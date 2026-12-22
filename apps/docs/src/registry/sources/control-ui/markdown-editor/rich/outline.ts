import type { SyntaxNode } from "@lezer/common";
import { GFM, parser } from "@lezer/markdown";

export const strictParser = parser.configure(GFM);

const blankParagraph = /^(?:\s|&nbsp;)*$/;
const markerAlone = /^([ \t>]*(?:[-+*]|\d{1,9}[.)]))[ \t]*(?=\n[ \t>]*\S)/gm;
const numberedLine = /\n([ \t>]*)\d{1,9}[.)](?=[ \t])/g;
const tableLine = /\n([ \t>]*)(\d{1,9}[.)](?=\s|$))?/g;
const blankLine = /\n[ \t>]*\n/;

const containers = new Set(["Blockquote", "ListItem"]);
const lists = new Set(["OrderedList", "BulletList"]);
const paragraphs = new Set(["Paragraph", "Task"]);
const underlinedHeadings = new Set(["SetextHeading1", "SetextHeading2"]);
const leaves: Record<string, string> = { CodeBlock: "code", FencedCode: "code", HorizontalRule: "break" };

/** The parser ends an item at its first blank line when only the marker stands on the item's first line. A comment there changes nothing else. */
const withFilledMarkers = (markdown: string) => markdown.replace(markerAlone, "$1 <!---->");

/** The parser sees no table in a delimiter row with a space after its last pipe. */
const withTrimmedRows = (markdown: string) => markdown.replace(/\|[ \t]+$/gm, "|");

const widthOf = (text: string) => [...text].reduce((width, character) => width + (character === "\t" ? 4 - (width % 4) : 1), 0);

/** The column a line must reach to stay inside the item or quote. */
function contentColumn(source: string, container: SyntaxNode): number {
  const columnOf = (position: number) => widthOf(source.slice(source.lastIndexOf("\n", position - 1) + 1, position));
  const [mark] = container.getChildren("ListMark");
  return mark?.nextSibling ? columnOf(mark.nextSibling.from) : columnOf(container.from) + 1;
}

const blankLineIn = (indent: string) => `\n${indent.trimEnd()}`;

type Edit = { at: number; insert: string };

/** Only a 1 opens a list inside a paragraph. The parser says so too of a number that already stands outside the paragraph's item or quote, where any number does. */
function* listsBelowParagraph(source: string, { from, to, parent }: SyntaxNode): Generator<Edit> {
  if (!(parent && containers.has(parent.name))) return;
  const inside = contentColumn(source, parent);
  for (const { index, 1: indent = "" } of source.slice(from, to).matchAll(numberedLine)) {
    if (widthOf(indent) < inside) yield { at: from + index, insert: blankLineIn(indent) };
  }
}

/** A line outside a table's item or quote is no part of the table: under its header it is more text, further down it ends the table, and so does any number. The parser reads on. */
function* linesBelowTable(source: string, { from, to, parent }: SyntaxNode): Generator<Edit> {
  const inside = parent && containers.has(parent.name) ? contentColumn(source, parent) : 0;
  for (const { index, 1: indent = "", 2: number } of source.slice(from, to).matchAll(tableLine)) {
    const isOutside = widthOf(indent) < inside;
    const isDelimiterRow = from + index === source.indexOf("\n", from);
    if (isDelimiterRow && isOutside) return yield { at: from + index + 1 + indent.length, insert: "\\" };
    if (number || isOutside) yield { at: from + index, insert: blankLineIn(indent) };
  }
}

/** Has the parser start and end blocks where the spec does, by means of blank lines and escapes. */
function withBlocksSetApart(source: string): string {
  const parts: string[] = [];
  let copied = 0;
  strictParser.parse(source).iterate({
    enter({ name, node }) {
      const isTable = name === "Table";
      if (!(isTable || paragraphs.has(name) || underlinedHeadings.has(name))) return;
      for (const { at, insert } of isTable ? linesBelowTable(source, node) : listsBelowParagraph(source, node)) {
        parts.push(source.slice(copied, at), insert);
        copied = at;
      }
      return false;
    },
  });
  return parts.join("") + source.slice(copied);
}

function lastBlockOf(node: SyntaxNode | null): SyntaxNode | null {
  return node && (containers.has(node.name) || lists.has(node.name)) ? lastBlockOf(node.lastChild) : node;
}

/** The parser lets any number open a list under a paragraph of a numbered list, and a table open under a paragraph whose item or quote it stands outside of. */
function continuesParagraph(source: string, { name, from, prevSibling }: SyntaxNode): boolean {
  const reopensList = name === "OrderedList" && Number.parseInt(source.slice(from), 10) !== 1;
  const paragraph = name === "Table" ? lastBlockOf(prevSibling) : prevSibling;
  if (!paragraph || !paragraphs.has(paragraph.name) || blankLine.test(source.slice(paragraph.to, from))) return false;
  return name === "Table" ? paragraph !== prevSibling : reopensList;
}

function leafOutline(name: string, text: string, rowCount: number) {
  if (paragraphs.has(name)) return blankParagraph.test(text) ? undefined : "text";
  if (name === "OrderedList") return `from ${Number.parseInt(text, 10)}`;
  if (name === "Table") return `table of ${rowCount}`;
  const [, level] = /^(?:ATX|Setext)Heading(\d)$/.exec(name) ?? [];
  return level ? `h${level}` : leaves[name];
}

/** The blocks of a document and how they nest, read by a parser that keeps closer to the CommonMark spec than the editor's own. */
export function blockOutline(markdown: string): string {
  const source = withBlocksSetApart(withTrimmedRows(withFilledMarkers(markdown.replace(/\r\n?/g, "\n"))));
  const outline: string[] = [];
  strictParser.parse(source).iterate({
    enter({ name, from, to, node }) {
      if (continuesParagraph(source, node)) return false;
      if (containers.has(name)) outline.push(`${name}(`);
      const leaf = leafOutline(name, source.slice(from, to), node.getChildren("TableRow").length);
      if (leaf) outline.push(leaf);
      return name === "Document" || containers.has(name) || lists.has(name);
    },
    leave({ name }) {
      if (containers.has(name)) outline.push(")");
    },
  });
  return outline.join(" ");
}

export const tablesIn = (outline: string) => outline.split("table of").length - 1;
