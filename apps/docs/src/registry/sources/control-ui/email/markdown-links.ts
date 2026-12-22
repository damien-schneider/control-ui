import type { SyntaxNode, SyntaxNodeRef } from "@lezer/common";
import { GFM, InlineContext, type InlineParser, parser } from "@lezer/markdown";

export type LinkDestination = { url: string; title?: string };
type LinkTarget = LinkDestination & { end: number };
type Opener = { index: number; from: number; to: number; kind: "Link" | "Image" };
type Brackets = { open: Opener[]; lastOpened: number; lastLinked: number };

const openingBracket = "[".charCodeAt(0);
const closingBracket = "]".charCodeAt(0);
const exclamationMark = "!".charCodeAt(0);
const space = " ".charCodeAt(0);

const quotedAddress = /<([^\\<>\n]*(?:\\.[^\\<>\n]*)*)>/y;
const addressPiece = /[^ \t\r\n()\\]+|\\[()\\]?|[()]/y;
const titleAndEnd = /(?:[ \t\r\n]+("(?:[^\\"]|\\.)*"|'(?:[^\\']|\\.)*'|\((?:[^\\()]|\\.)*\)))?[ \t\r\n]*\)/sy;
const linkLabel = /\[(?!\s+\])((?:[^\\[\]]|\\.)*)\]/sy;

/** Without a limit, every address left open is read to the end of the text: `[a](b[a](b[a](b`. */
const maxParenthesesInAddress = 32;

/** The parser looks for a line's end from each space on. The first space of a run has already found the answer for the others. */
const runOfSpaces: InlineParser = {
  name: "RunOfSpaces",
  before: "HardBreak",
  parse: (context, next, at) => (next === space && context.char(at - 1) === space ? at + 1 : -1),
};

const markdownParser = parser.configure([GFM, { remove: ["Link", "Image", "LinkEnd"], parseInline: [runOfSpaces] }]);

export const unescapedMarkdown = (text: string) => text.replace(/\\([!-/:-@[-`{-~])/g, "$1").replaceAll("&amp;", "&");

const labelKey = (label: string) => label.trim().toLowerCase().replace(/\s+/g, " ");

function matchAt(pattern: RegExp, text: string, at: number) {
  pattern.lastIndex = at;
  return pattern.exec(text);
}

function bareAddress(text: string, from: number) {
  let depth = 0;
  let to = from;
  for (let piece = matchAt(addressPiece, text, to)?.[0]; piece; piece = matchAt(addressPiece, text, to)?.[0]) {
    if (piece === "(") depth += 1;
    if (piece === ")") depth -= 1;
    if (depth < 0) return text.slice(from, to);
    if (depth > maxParenthesesInAddress) return undefined;
    to += piece.length;
  }
  return depth === 0 ? text.slice(from, to) : undefined;
}

/** The `(address "title")` written right after a link's text. */
function inlineTarget(text: string, from: number): LinkTarget | undefined {
  const start = matchAt(/\([ \t\r\n]*/y, text, from);
  if (!start) return undefined;
  const addressFrom = from + start[0].length;
  const quoted = matchAt(quotedAddress, text, addressFrom);
  const address = quoted ? quoted[1] : bareAddress(text, addressFrom);
  if (address === undefined || !(quoted || address)) return undefined;
  const tailFrom = addressFrom + (quoted ? quoted[0] : address).length;
  const tail = matchAt(titleAndEnd, text, tailFrom);
  if (!tail) return undefined;
  return {
    url: unescapedMarkdown(address),
    title: tail[1] && unescapedMarkdown(tail[1].slice(1, -1)),
    end: tailFrom + tail[0].length,
  };
}

function linkDefinitions(source: string) {
  const definitions = new Map<string, LinkDestination>();
  const define = ({ name, node }: SyntaxNodeRef) => {
    if (name !== "LinkReference") return;
    const textOf = (child: SyntaxNode | null) => (child ? source.slice(child.from, child.to) : "");
    const key = labelKey(textOf(node.getChild("LinkLabel")).slice(1, -1));
    const title = textOf(node.getChild("LinkTitle"));
    if (definitions.has(key)) return;
    definitions.set(key, {
      url: unescapedMarkdown(textOf(node.getChild("URL")).replace(/^<|>$/g, "")),
      title: title ? unescapedMarkdown(title.slice(1, -1)) : undefined,
    });
  };
  markdownParser.parse(source).iterate({ enter: define });
  return definitions;
}

/**
 * Reads links and images only where the brackets lead to an address. The parser's own reader takes any brackets for a link, even
 * `[2024]`, and then allows no link around them.
 */
function linkReaders(definitions: ReadonlyMap<string, LinkDestination>, destinations: Map<number, LinkDestination>): InlineParser[] {
  const bracketsIn = new WeakMap<InlineContext, Brackets>();

  function openBrackets(context: InlineContext, kind: Opener["kind"], from: number, to: number) {
    const delimiter = kind === "Link" ? InlineContext.linkStart : InlineContext.imageStart;
    context.addDelimiter(delimiter, from, to, true, false);
    const index = context.findOpeningDelimiter(delimiter);
    if (index === null) return -1;
    const brackets = bracketsIn.get(context) ?? { open: [], lastOpened: -1, lastLinked: -1 };
    bracketsIn.set(context, brackets);
    brackets.open.push({ index, from, to, kind });
    brackets.lastOpened = from;
    return to;
  }

  function referenceTarget(context: InlineContext, opener: Opener, at: number, lastOpened: number): LinkTarget | undefined {
    const label = matchAt(linkLabel, context.text, at + 1 - context.offset);
    const holdsBrackets = lastOpened > opener.from;
    const ownText = holdsBrackets ? undefined : context.slice(opener.to, at);
    const name = label?.[1] || ownText;
    const destination = name && definitions.get(labelKey(name));
    return destination ? { ...destination, end: at + 1 + (label?.[0].length ?? 0) } : undefined;
  }

  function closeBrackets(context: InlineContext, at: number) {
    const brackets = bracketsIn.get(context);
    const opener = brackets?.open.pop();
    if (!(brackets && opener)) return -1;
    const holdsLink = brackets.lastLinked > opener.from;
    if (opener.kind === "Link" && holdsLink) return -1;
    const afterText = at + 1 - context.offset;
    const inline = inlineTarget(context.text, afterText);
    const target = inline ? { ...inline, end: inline.end + context.offset } : referenceTarget(context, opener, at, brackets.lastOpened);
    if (!target) return -1;
    if (opener.kind === "Link") brackets.lastLinked = opener.from;
    const text = context.takeContent(opener.index);
    const { end, ...destination } = target;
    destinations.set(opener.from, destination);
    return context.addElement(
      context.elt(opener.kind, opener.from, end, [
        context.elt("LinkMark", opener.from, opener.to),
        ...(opener.kind === "Link" ? text : []),
        context.elt("LinkMark", at, at + 1),
      ]),
    );
  }

  return [
    { name: "Link", parse: (context, next, at) => (next === openingBracket ? openBrackets(context, "Link", at, at + 1) : -1) },
    {
      name: "Image",
      parse: (context, next, at) =>
        next === exclamationMark && context.char(at + 1) === openingBracket ? openBrackets(context, "Image", at, at + 2) : -1,
    },
    { name: "LinkEnd", parse: (context, next, at) => (next === closingBracket ? closeBrackets(context, at) : -1) },
  ];
}

/** The document's blocks and inline content, and where the link or image that starts at a position leads. */
export function parseMarkdown(source: string) {
  const destinations = new Map<number, LinkDestination>();
  const { topNode } = markdownParser.configure({ parseInline: linkReaders(linkDefinitions(source), destinations) }).parse(source);
  return { topNode, destinationOf: (node: SyntaxNode) => destinations.get(node.from) };
}
