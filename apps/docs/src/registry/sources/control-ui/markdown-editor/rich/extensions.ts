import {
  type AnyExtension,
  Extension,
  type Extensions,
  flattenExtensions,
  getExtensionField,
  type JSONContent,
  Mark,
  type MarkdownParseHelpers,
  type MarkdownToken,
  Node,
} from "@tiptap/core";
import Image from "@tiptap/extension-image";
import Paragraph from "@tiptap/extension-paragraph";
import { Markdown, MarkdownManager } from "@tiptap/markdown";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";
import StarterKit from "@tiptap/starter-kit";
import { markdownHeadingAttributes } from "@/components/control-ui/ui/markdown-heading";
import { type MarkdownUrlPolicy, persistentUrlPolicy } from "../url-policy";
import { listItemBlock, MarkdownTaskList, nowhereInText, parseBulletList, renderListItem, startsWithText, taskListToken } from "./lists";
import { markdownMeaning } from "./meaning";
import { blockOutline, tablesIn } from "./outline";
import { hasExtraCells, MarkdownTables } from "./table-markdown";
import { withKeptTabs, withTabs } from "./tabs";
import { MarkdownTaskItem } from "./task-item";

const escapeLinkText = (text: string) => text.replace(/[\\[\]]/g, "\\$&");

function linkTarget(url: unknown, title: unknown) {
  const href = String(url ?? "");
  const destination = /\s/.test(href) ? `<${href.replace(/[<>]/g, "\\$&")}>` : href.replace(/[()]/g, "\\$&");
  return title ? `${destination} "${String(title).replace(/[\\"]/g, "\\$&")}"` : destination;
}

/** Keeps paragraph text that looks like a heading, list, rule, blank line or indented code from becoming one when the document reopens. */
function escapeBlockMarkers(markdown: string) {
  return markdown
    .replace(/[ \t\n]+$/, "")
    .replace(/^[ \t]*(?=\n)/gm, "\\")
    .split("\n")
    .map((line, index) => {
      const text = index === 0 ? line.replace(/^[ \t]+/, "") : line;
      if (/^[ \t]*(?:#{1,6}(?:[ \t]|$)|[-+](?:[ \t]|$)|-[- \t]*$|=+[ \t]*$)/.test(text)) return text.replace(/[^ \t]/, "\\$&");
      return text.replace(index === 0 ? /^(\d{1,9})([.)])(?=[ \t]|$)/ : /^([ \t]*1)([.)])(?=[ \t])/, "$1\\$2");
    })
    .join("\n");
}

/** The serializer writes `&nbsp;` where a blank paragraph or nested item would otherwise vanish. */
function withoutBlankMarker(content: JSONContent[]) {
  const [first] = content;
  return content.length === 1 && first?.type === "text" && ["&nbsp;", "\u00a0"].includes(first.text ?? "") ? [] : content;
}

const MarkdownParagraph = Paragraph.extend({
  parseMarkdown: (token, helpers) =>
    helpers.createNode("paragraph", undefined, withoutBlankMarker(helpers.parseInline(token.tokens ?? []))),
  renderMarkdown: (node, helpers, context) => {
    if (!node.content?.length) {
      const previous = context.previousNode;
      return previous?.type === "paragraph" && !previous.content?.length ? "&nbsp;" : "";
    }
    const markdown = helpers.renderChildren(node.content);
    return context.parentType === "table" ? markdown : escapeBlockMarkers(markdown);
  },
});

function markdownImage(isUrlAllowed: MarkdownUrlPolicy) {
  return Image.extend({
    renderMarkdown: (node) => {
      const image = `![${escapeLinkText(String(node.attrs?.alt ?? ""))}](${linkTarget(node.attrs?.src, node.attrs?.title)})`;
      const link = node.marks?.find((mark) => mark.type === "link")?.attrs;
      return link ? `[${image}](${linkTarget(link.href, link.title)})` : image;
    },
    // a pasted image with a refused URL would save as "![alt]()" and force the whole document into source mode
    parseHTML() {
      return [
        {
          tag: 'img[src]:not([src^="data:"])',
          getAttrs: (element) => (isUrlAllowed(element.getAttribute("src") ?? "", "image") ? null : false),
        },
      ];
    },
    addAttributes() {
      return {
        ...this.parent?.(),
        src: {
          default: null,
          parseHTML: (element) => {
            const src = element.getAttribute("src") ?? "";
            return isUrlAllowed(src, "image") ? src : null;
          },
          renderHTML: (attributes) => ({ src: isUrlAllowed(attributes.src ?? "", "image") ? attributes.src : undefined }),
        },
      };
    },
  });
}

/** A URL typed as plain text rather than written as a link: a refused one stays the text it already is. */
function isBareUrl(token: MarkdownToken) {
  return token.type === "link" && token.raw === token.text;
}

/** A bare URL takes in the backslashes the serializer writes, which would double with every save. */
const withoutEscapes = (node: JSONContent) => ({ ...node, text: node.text?.replace(/\\([\\`*_[\]~])/g, "$1") });

function markdownFidelity(extension: AnyExtension, isUrlAllowed: MarkdownUrlPolicy): AnyExtension {
  switch (extension.name) {
    case "heading":
      return extension.extend({
        renderMarkdown: (node, helpers) => {
          if (!node.content?.length) return "";
          const text = helpers
            .renderChildren(node.content)
            .replace(/ *\n/g, "<br>")
            .replace(/(^|[ \t])(#+[ \t]*)$/, "$1\\$2");
          return `${"#".repeat(Number(node.attrs?.level ?? 1))} ${text}`;
        },
      });
    case "codeBlock":
      return extension.extend({
        parseMarkdown: (token, helpers) =>
          helpers.createNode("codeBlock", { language: token.lang || null }, token.text ? [helpers.createTextNode(token.text)] : []),
        renderMarkdown: (node, helpers) => {
          const code = helpers.renderChildren(node.content ?? []);
          const innerFences = Array.from(code.matchAll(/^[ \t]*(`{3,})/gm), ([, run]) => run?.length ?? 0);
          const fence = "`".repeat(Math.max(2, ...innerFences) + 1);
          return `${fence}${node.attrs?.language ?? ""}\n${code}\n${fence}`;
        },
      });
    case "bulletList":
      return extension.extend({ parseMarkdown: parseBulletList });
    case "listItem":
      return extension.extend({
        parseMarkdown(token, helpers) {
          const item = this.parent?.({ ...token, tokens: token.tokens?.map(listItemBlock) }, helpers) ?? [];
          if (Array.isArray(item) || "mark" in item) return item;
          const content = item.content?.map((child) =>
            child.type === "paragraph" ? { ...child, content: withoutBlankMarker(child.content ?? []) } : child,
          );
          return { ...item, content };
        },
        renderMarkdown(node, helpers, context) {
          const item = this.parent ? renderListItem(this.parent, node, helpers, context) : "";
          // a marker with only a space after it reads as a paragraph; the bare marker reads as an empty item
          return item.replace(/^(\S+) (?=\n|$)/, "$1");
        },
      });
    case "orderedList":
      return extension.extend({
        // TipTap's own tokenizer flattens a list nested below a bullet and reads "A. Smith" as a lettered list
        markdownTokenizer: { name: "orderedList", level: "block", start: nowhereInText, tokenize: () => undefined },
        parseMarkdown: (token: MarkdownToken, helpers: MarkdownParseHelpers) =>
          token.ordered
            ? helpers.createNode(
                "orderedList",
                token.start > 1 ? { start: token.start } : undefined,
                helpers.parseChildren(token.items ?? []),
              )
            : [],
      });
    case "link":
      if (!(extension instanceof Mark)) return extension;
      return extension.extend({
        // text typed after a link, or after a mention, is not part of it
        inclusive: false,
        parseMarkdown: (token, helpers) => {
          const content = helpers.parseInline(token.tokens ?? []);
          if (isBareUrl(token) && !isUrlAllowed(token.href, "link")) return content.map(withoutEscapes);
          const link = { type: "link", attrs: { href: token.href, title: token.title || null } };
          return content.map((node) => ({ ...node, marks: [...(node.marks ?? []), link] }));
        },
        renderMarkdown: (node, helpers) =>
          `[${helpers.renderChildren(node.content ?? [])}](${linkTarget(node.attrs?.href, node.attrs?.title)})`,
      });
    case "code":
      // Markdown puts inline code inside links and emphasis; TipTap's default strips those marks on the first edit
      return extension instanceof Mark ? extension.extend({ excludes: "", priority: 50 }) : extension;
    default:
      return extension;
  }
}

function markdownStarterKit(isUrlAllowed: MarkdownUrlPolicy) {
  return StarterKit.extend({
    addExtensions() {
      return (this.parent?.() ?? []).map((extension) => markdownFidelity(extension, isUrlAllowed));
    },
  });
}

/** The parser only turns `<br>` into a line break where a DOM exists; here it is Markdown for a table cell's line break. */
const MarkdownLineBreaks = Extension.create({
  name: "markdownLineBreaks",
  markdownTokenizer: {
    name: "lineBreak",
    level: "inline",
    start: "<",
    tokenize: (source) => {
      const raw = /^<br\s*\/?>(?:[ \t]*\n[ \t]*)?/i.exec(source)?.[0];
      return raw ? { type: "br", raw } : undefined;
    },
  },
});

function decodeEntity(entity: string) {
  if (typeof document === "undefined") return entity;
  const element = document.createElement("textarea");
  element.innerHTML = entity;
  return element.value;
}

/** TipTap decodes the XML entities alone; any other would show as its source and be saved with its ampersand escaped. */
const MarkdownEntities = Extension.create({
  name: "markdownEntities",
  markdownTokenizer: {
    name: "namedEntity",
    level: "inline",
    start: "&",
    tokenize: (source) => {
      const raw = /^&[a-z][a-z\d]*;/i.exec(source)?.[0];
      const text = raw && decodeEntity(raw);
      return text && text !== raw ? { type: "escape", raw, text } : undefined;
    },
  },
});

/** Code goes innermost and restarts wherever the marks around it change, since nothing inside backticks is formatting. */
function nestCodeMarks(node: JSONContent): JSONContent {
  const content = node.content?.map(nestCodeMarks);
  const code = node.marks?.find((mark) => mark.type === "code");
  if (!(node.marks && code)) return content ? { ...node, content } : node;
  const around = node.marks.filter((mark) => mark !== code);
  return { ...node, marks: [...around, { ...code, attrs: { ...code.attrs, around: JSON.stringify(around) } }] };
}

const MarkdownHeadings = Extension.create({
  name: "markdownHeadings",
  addGlobalAttributes() {
    return [
      {
        types: ["heading"],
        attributes: {
          markdownHeading: {
            default: null,
            renderHTML: (attributes) =>
              markdownHeadingAttributes(([1, 2, 3, 4, 5, 6] as const).find((level) => level === attributes.level) ?? 1),
          },
        },
      },
    ];
  },
});

export type MarkdownExtensionOptions = {
  /** Extra TipTap extensions, applied after the built-in Markdown set. */
  extensions?: Extensions;
  isUrlAllowed?: MarkdownUrlPolicy;
};

export const ImageUpload = Node.create({
  name: "imageUpload",
  group: "block",
  atom: true,
  selectable: true,
  addAttributes: () => ({ id: { default: null }, label: { default: "" } }),
  renderHTML: ({ node }) => ["div", { "data-image-upload": "", role: "status" }, node.attrs.label],
  renderMarkdown: () => "",
});

export function markdownExtensions({ extensions = [], isUrlAllowed = persistentUrlPolicy }: MarkdownExtensionOptions = {}) {
  return [
    markdownStarterKit(isUrlAllowed).configure({
      underline: false,
      paragraph: false,
      dropcursor: { color: false, width: 2 },
      link: { openOnClick: false, isAllowedUri: (url) => isUrlAllowed(url, "link") },
    }),
    MarkdownParagraph,
    MarkdownHeadings,
    MarkdownLineBreaks,
    MarkdownEntities,
    markdownImage(isUrlAllowed).configure({ allowBase64: false, inline: true }),
    MarkdownTaskList,
    MarkdownTaskItem.configure({ nested: true, HTMLAttributes: { "data-type": "taskItem" } }),
    MarkdownTables.configure({ table: { resizable: false } }),
    ImageUpload,
    ...extensions,
  ];
}

const builtInTokens = [
  "space",
  "code",
  "heading",
  "hr",
  "blockquote",
  "list",
  "list_item",
  "paragraph",
  "text",
  "escape",
  "link",
  "image",
  "strong",
  "em",
  "codespan",
  "br",
  "del",
  "table",
  "def",
  taskListToken,
  "taskItem",
  "checkbox",
];

/** The token types an extra extension declares it can parse, so documents using its syntax stay in the rich view. */
function parsedTokens(extensions: Extensions) {
  return flattenExtensions(extensions).flatMap((extension): string[] => {
    if (!getExtensionField(extension, "parseMarkdown")) return [];
    const tokenName = getExtensionField(extension, "markdownTokenName");
    return [typeof tokenName === "string" ? tokenName : extension.name];
  });
}

export class MarkdownCodec extends MarkdownManager {
  readonly supportedTokens: ReadonlySet<string>;
  /** A mounting editor asks for the same document more than once, and the answer takes several parses. */
  lastRead: { markdown: string; isUrlAllowed: MarkdownUrlPolicy; document: JSONContent | null } | null = null;

  constructor(options: MarkdownExtensionOptions = {}) {
    super({ extensions: markdownExtensions(options) });
    this.supportedTokens = new Set([...builtInTokens, ...parsedTokens(options.extensions ?? [])]);
  }

  /** Its tokens hold stand-ins for some tabs, so they are for comparing, not for showing. */
  tokens(markdown: string): ReturnType<MarkdownManager["instance"]["lexer"]> {
    return this.instance.lexer(withKeptTabs(markdown));
  }

  override parse(markdown: string) {
    const kept = withKeptTabs(markdown);
    const document = super.parse(kept);
    return kept === markdown ? document : withTabs(document);
  }

  override serialize(document: JSONContent) {
    return super.serialize(nestCodeMarks(document));
  }
}

/** TipTap's Markdown extension builds a codec per editor; this one lends the editor a shared codec instead. */
export function editorMarkdown(codec: MarkdownCodec) {
  return Markdown.extend({
    onBeforeCreate() {
      this.storage.manager = codec;
      this.editor.markdown = codec;
      this.editor.getMarkdown = () => codec.serialize(this.editor.getJSON());
    },
  });
}

const noExtensions: Extensions = [];
const codecs = new WeakMap<MarkdownUrlPolicy, WeakMap<Extensions, MarkdownCodec>>();

/** Every codec adds its tokenizers to the one global `marked`, for good, so equal options share a codec instead of slowing each later parse. */
export function createMarkdownCodec({ extensions = noExtensions, isUrlAllowed = persistentUrlPolicy }: MarkdownExtensionOptions = {}) {
  const forPolicy = codecs.get(isUrlAllowed) ?? new WeakMap<Extensions, MarkdownCodec>();
  codecs.set(isUrlAllowed, forPolicy);
  const codec = forPolicy.get(extensions) ?? new MarkdownCodec({ extensions, isUrlAllowed });
  forPolicy.set(extensions, codec);
  return codec;
}

const isToken = (value: object): value is MarkdownToken & { type: string } =>
  "raw" in value && "type" in value && typeof value.type === "string";

function* tokensIn(value: unknown): Generator<MarkdownToken & { type: string }> {
  if (typeof value !== "object" || value === null) return;
  if (isToken(value)) yield value;
  for (const child of Object.values(value)) yield* tokensIn(child);
}

/** Whether this Markdown has syntax the rich view cannot hold: an unknown token, a table row with more cells than the table has columns, numbered tasks, a task that starts with a heading, a refused URL, or a definition nothing uses. */
export function hasUnsupportedSyntax(
  markdown: string,
  codec: MarkdownCodec,
  isUrlAllowed: MarkdownUrlPolicy = persistentUrlPolicy,
): boolean {
  const used = new Set<string>();
  const tokens = codec.tokens(markdown);
  for (const token of tokensIn(tokens)) {
    const { type, href } = token;
    if (!codec.supportedTokens.has(type)) return true;
    if (type === "table" && hasExtraCells(token)) return true;
    if (type === "list" && token.items?.some((item) => item.task && (token.ordered || !startsWithText(item)))) return true;
    if (type !== "link" && type !== "image") continue;
    if (!(isUrlAllowed(href, type) || isBareUrl(token))) return true;
    used.add(href);
  }
  return Object.values(tokens.links).some(({ href }) => !(href && used.has(href)));
}

/** Whether the editor's parser finds the tables the spec does: one it makes up or overlooks would be saved as a table, or as text, for good. */
function readsItsTables(markdown: string, codec: MarkdownCodec) {
  const found = Array.from(tokensIn(codec.tokens(markdown))).filter(({ type }) => type === "table");
  return found.length === tablesIn(blockOutline(markdown));
}

/** Whether this Markdown still says the same after saving the document it opened as, and after doing so again. */
function survivesSaving(markdown: string, document: JSONContent, codec: MarkdownCodec) {
  const meaning = (source: string) => markdownMeaning(codec.tokens(source));
  // the editor's parser misreads some lists and tables, and would misread the saved text the same way
  const saysTheSame = (before: string, after: string) =>
    before === after || (meaning(before) === meaning(after) && blockOutline(before) === blockOutline(after));
  const saved = codec.serialize(document);
  if (saved === markdown) return true;
  return readsItsTables(markdown, codec) && saysTheSame(markdown, saved) && saysTheSame(saved, codec.serialize(codec.parse(saved)));
}

/** The document the rich view edits for this Markdown, or null when only its source can be edited because the rich view would lose part of it. */
export function richDocument(
  markdown: string,
  codec: MarkdownCodec,
  isUrlAllowed: MarkdownUrlPolicy = persistentUrlPolicy,
): JSONContent | null {
  const { lastRead } = codec;
  if (lastRead?.markdown === markdown && lastRead.isUrlAllowed === isUrlAllowed) return lastRead.document;
  const parsed = hasUnsupportedSyntax(markdown, codec, isUrlAllowed) ? null : codec.parse(markdown);
  const document = parsed && survivesSaving(markdown, parsed, codec) ? parsed : null;
  codec.lastRead = { markdown, isUrlAllowed, document };
  return document;
}

/** What the rich view shows for this Markdown; nothing when only its source can be edited, or on the server, which renders the source view. */
export function richContent(markdown: string, codec: MarkdownCodec, isUrlAllowed: MarkdownUrlPolicy): JSONContent | "" {
  const content = typeof document === "undefined" ? null : richDocument(markdown, codec, isUrlAllowed);
  return content?.content?.length ? content : "";
}

/** Pending uploads, empty task items and blank paragraphs are not content; text and images are. */
export function hasMarkdownContent(document: ProseMirrorNode): boolean {
  let found = false;
  document.descendants((node) => {
    found ||= node.type.name === "image" || Boolean(node.isText && node.text?.trim());
    return !found;
  });
  return found;
}
