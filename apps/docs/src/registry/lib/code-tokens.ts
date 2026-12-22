import type { HighlighterCore, ThemedToken } from "shiki/core";

// shared Shiki tokenizer for code primitives (Code, CodeDiff, Markdown) — CSS-var theme
// (not baked github-light/dark), tokens resolve `var(--code-token-*)`, revalued by active color scope in code.css
// pure+isomorphic (RSC awaits, client highlights in effect); LRU cache (lang\ncode) keeps re-highlight cheap; null = unknown lang

export type CodeTokenStyle = {
  color?: string;
  fontStyle?: "italic" | "normal";
  fontWeight?: "bold" | "normal";
  textDecoration?: "underline";
};

export type CodeToken = { content: string; style?: CodeTokenStyle };
export type CodeTokenLine = CodeToken[];
export type CodeTokenLines = CodeTokenLine[];
export type CodeEmphasisSegment = { text: string; emphasis: boolean };
export type CodeTokenEmphasisRun = CodeToken & { emphasis: boolean; start: number };

export const CODE_THEME_NAME = "agent-code";
export const CODE_VARIABLE_PREFIX = "--code-";

const languageLoaders = {
  bash: () => import("shiki/langs/bash.mjs"),
  css: () => import("shiki/langs/css.mjs"),
  diff: () => import("shiki/langs/diff.mjs"),
  html: () => import("shiki/langs/html.mjs"),
  javascript: () => import("shiki/langs/javascript.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  jsx: () => import("shiki/langs/jsx.mjs"),
  markdown: () => import("shiki/langs/markdown.mjs"),
  python: () => import("shiki/langs/python.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  typescript: () => import("shiki/langs/typescript.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
};

type CodeLanguage = keyof typeof languageLoaders;

const languageAliases: Partial<Record<string, CodeLanguage>> = {
  bash: "bash",
  cjs: "javascript",
  css: "css",
  diff: "diff",
  html: "html",
  js: "javascript",
  json: "json",
  json5: "json",
  jsx: "jsx",
  markdown: "markdown",
  md: "markdown",
  mjs: "javascript",
  node: "javascript",
  py: "python",
  python: "python",
  sh: "bash",
  shell: "bash",
  ts: "typescript",
  tsx: "tsx",
  typescript: "typescript",
  yaml: "yaml",
  yml: "yaml",
  zsh: "bash",
};

// Shiki FontStyle bitmask (Italic = 1, Bold = 2, Underline = 4).
const FONT_STYLE_ITALIC = 1;
const FONT_STYLE_BOLD = 2;
const FONT_STYLE_UNDERLINE = 4;

let highlighterPromise: Promise<HighlighterCore> | null = null;

export function normalizeLanguage(language?: string | null): CodeLanguage | undefined {
  const alias = language?.toLowerCase();
  return alias && Object.hasOwn(languageAliases, alias) ? languageAliases[alias] : undefined;
}

function getHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const [{ createHighlighterCore, createCssVariablesTheme }, { createJavaScriptRegexEngine }] = await Promise.all([
        import("shiki/core"),
        import("shiki/engine/javascript"),
      ]);

      const theme = createCssVariablesTheme({
        name: CODE_THEME_NAME,
        variablePrefix: CODE_VARIABLE_PREFIX,
        fontStyle: true,
      });

      return createHighlighterCore({
        themes: [theme],
        langs: [],
        engine: createJavaScriptRegexEngine(),
      });
    })();
    // a failed chunk load must not poison every later highlight
    highlighterPromise.catch(() => {
      highlighterPromise = null;
    });
  }

  return highlighterPromise;
}

// Past Shiki's default time limit a line ends in the middle of a string or tag, which then colors every line below it.
const TOKENIZER_LIMITS = { tokenizeTimeLimit: 0, tokenizeMaxLineLength: 20_000 };

const FENCE_LANGUAGE = /^[ \t]*(?:`{3,}|~{3,})[ \t]*([\w-]+)/gm;

// Markdown colors a fence only when the grammar of its language is loaded too
function languagesIn(code: string, lang: CodeLanguage): CodeLanguage[] {
  if (lang !== "markdown") return [lang];
  return [lang, ...[...code.matchAll(FENCE_LANGUAGE)].flatMap((match) => normalizeLanguage(match[1]) ?? [])];
}

const languageLoads = new Map<CodeLanguage, Promise<void>>();

function loadLanguage(highlighter: HighlighterCore, language: CodeLanguage): Promise<void> {
  const pending = languageLoads.get(language);
  if (pending) return pending;
  const load = highlighter.loadLanguage(languageLoaders[language]);
  languageLoads.set(language, load);
  // as with the highlighter, a failed chunk load is retried by the next highlight
  load.catch(() => languageLoads.delete(language));
  return load;
}

function tokenStyle(token: ThemedToken): CodeTokenStyle | undefined {
  const style: CodeTokenStyle = {};
  if (token.color) style.color = token.color;
  const fontStyle = token.fontStyle ?? 0;
  if (fontStyle > 0) {
    if ((fontStyle & FONT_STYLE_ITALIC) !== 0) style.fontStyle = "italic";
    if ((fontStyle & FONT_STYLE_BOLD) !== 0) style.fontWeight = "bold";
    if ((fontStyle & FONT_STYLE_UNDERLINE) !== 0) style.textDecoration = "underline";
  }
  return style.color || style.fontStyle || style.fontWeight || style.textDecoration ? style : undefined;
}

// Small LRU: streaming/virtualized views re-highlight same code repeatedly.
const CACHE_LIMIT = 200;
const cache = new Map<string, CodeTokenLines | null>();

function cacheGet(key: string): CodeTokenLines | null | undefined {
  const value = cache.get(key);
  if (value !== undefined) {
    cache.delete(key); // refresh recency
    cache.set(key, value);
  }
  return value;
}

function cacheSet(key: string, value: CodeTokenLines | null): void {
  cache.set(key, value);
  if (cache.size > CACHE_LIMIT) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
}

function reconstructs(value: string, parts: readonly string[]): boolean {
  return parts.join("") === value;
}

function coveringTokens(plain: string, tokens: CodeTokenLine | null): CodeTokenLine {
  const parts = tokens?.filter((token) => token.content.length > 0) ?? [];
  return reconstructs(
    plain,
    parts.map((token) => token.content),
  )
    ? parts
    : [{ content: plain }];
}

function coveringSegments(plain: string, segments: readonly CodeEmphasisSegment[] | undefined): readonly CodeEmphasisSegment[] {
  const parts = segments?.filter((segment) => segment.text.length > 0) ?? [];
  return reconstructs(
    plain,
    parts.map((segment) => segment.text),
  )
    ? parts
    : [{ text: plain, emphasis: false }];
}

export function mergeCodeTokenLineWithEmphasis(
  plain: string,
  tokens: CodeTokenLine | null,
  segments: readonly CodeEmphasisSegment[] | undefined,
): CodeTokenEmphasisRun[] {
  const validTokens = coveringTokens(plain, tokens);
  const validSegments = coveringSegments(plain, segments);

  if (plain.length === 0) return [];

  const runs: CodeTokenEmphasisRun[] = [];
  let tokenIndex = 0;
  let segmentIndex = 0;
  let tokenOffset = 0;
  let segmentOffset = 0;
  let runStart = 0;

  while (tokenIndex < validTokens.length && segmentIndex < validSegments.length) {
    const token = validTokens[tokenIndex];
    const segment = validSegments[segmentIndex];
    if (!token || !segment) break;
    const length = Math.min(token.content.length - tokenOffset, segment.text.length - segmentOffset);
    runs.push({
      start: runStart,
      content: token.content.slice(tokenOffset, tokenOffset + length),
      ...(token.style ? { style: token.style } : {}),
      emphasis: segment.emphasis,
    });
    runStart += length;

    tokenOffset += length;
    segmentOffset += length;
    if (tokenOffset === token.content.length) {
      tokenIndex += 1;
      tokenOffset = 0;
    }
    if (segmentOffset === segment.text.length) {
      segmentIndex += 1;
      segmentOffset = 0;
    }
  }

  return runs;
}

// null for unknown language; memoized by `lang\ncode`
export async function highlightToTokens(code: string, language?: string | null): Promise<CodeTokenLines | null> {
  const lang = normalizeLanguage(language);
  if (!lang) return null;

  const key = `${lang}\n${code}`;
  const cached = cacheGet(key);
  if (cached !== undefined) return cached;

  const highlighter = await getHighlighter();
  await Promise.all(languagesIn(code, lang).map((needed) => loadLanguage(highlighter, needed)));
  // Concurrent callers can populate the cache while this call awaits the shared highlighter.
  const shared = cacheGet(key);
  if (shared !== undefined) return shared;
  const { tokens } = highlighter.codeToTokens(code, { lang, theme: CODE_THEME_NAME, ...TOKENIZER_LIMITS });
  const lines: CodeTokenLines = tokens.map((line) => line.map((token) => ({ content: token.content, style: tokenStyle(token) })));

  cacheSet(key, lines);
  return lines;
}
