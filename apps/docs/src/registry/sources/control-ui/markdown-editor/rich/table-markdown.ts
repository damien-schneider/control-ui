import { type MarkdownToken, Node } from "@tiptap/core";
import { escapeTableCellPipes, TableKit } from "@tiptap/extension-table";
import { nowhereInText } from "./lists";

const delimiterRow = /^ {0,3}(?:\| *)?:?-+:? *(?:\| *:?-+:? *)*(?:\| *)?$/;

/** The cells of a row, without the backslashes in them. A pipe in code is part of the code. */
function cellsOf(row: string) {
  const cells = escapeTableCellPipes(row).replace(/\\./g, "\\").split("|");
  if (!cells[0]?.trim()) cells.shift();
  if (!cells.at(-1)?.trim()) cells.pop();
  return cells;
}

const isTable = (header = "", delimiters = "") => delimiterRow.test(delimiters) && cellsOf(header).length === cellsOf(delimiters).length;

/** A row may hold more cells than the table has columns; every Markdown renderer leaves them out, and so would the saved text. */
export function hasExtraCells({ raw = "", header }: MarkdownToken) {
  const rows = raw.split("\n").slice(2);
  return rows.some((row) =>
    cellsOf(row)
      .slice(header.length)
      .some((cell) => cell.trim()),
  );
}

const upTo = (source: string, end: number) => (end < 0 ? source : source.slice(0, end));
const firstTwoLines = (source: string) => upTo(source, source.indexOf("\n", source.indexOf("\n") + 1));
const firstBlock = (source: string) => upTo(source, source.indexOf("\n\n"));

function markdownTable(table: Node) {
  const tokenizer = table.config.markdownTokenizer;
  return table.extend({
    markdownTokenizer: tokenizer && {
      ...tokenizer,
      start: nowhereInText,
      // TipTap splits everything left to read into lines at each block, so a long document took seconds to open,
      // and what it reads as something else than a table takes the text above it along
      tokenize(source, tokens, lexer) {
        const [header, delimiters] = firstTwoLines(source).split("\n");
        return isTable(header, delimiters) ? tokenizer.tokenize(firstBlock(source), tokens, lexer) : undefined;
      },
    },
    // TipTap's own blank lines around a table add up to a blank paragraph between two tables, and to another with every save
    renderMarkdown(node, helpers, context) {
      return this.parent?.(node, helpers, context).trim() ?? "";
    },
  });
}

/** A GFM cell is one line of inline content: a list or code block built inside one would come back as loose text. */
export const MarkdownTables = TableKit.extend({
  addExtensions() {
    return (this.parent?.() ?? []).map((extension) => {
      if (!(extension instanceof Node)) return extension;
      if (extension.name === "table") return markdownTable(extension);
      return ["tableCell", "tableHeader"].includes(extension.name)
        ? extension.extend({ content: "(paragraph | imageUpload)+" })
        : extension;
    });
  },
});
