import { decodeHtmlEntities, type MarkdownToken } from "@tiptap/core";
import { taskListToken } from "./lists";

type Run = { marks: string; text: string };

const quoted = (...values: unknown[]) => JSON.stringify(values.map((value) => value ?? ""));
const block = (name: string, content: string) => (content ? `<${name}>${content}</>` : "");

/** Text runs with the marks on them, whichever mark Markdown writes outermost. */
function inlineRuns(tokens: MarkdownToken[] | undefined, marks: readonly string[] = []): Run[] {
  const run = (text: string) => [{ marks: marks.toSorted().join(), text }];
  return (tokens ?? []).flatMap((token) => {
    switch (token.type) {
      case "text":
        return token.tokens ? inlineRuns(token.tokens, marks) : run(decodeHtmlEntities(token.text ?? ""));
      case "escape":
        return run(token.text ?? "");
      case "codespan":
        return run(`<code ${quoted(token.text)}>`);
      case "image":
        return run(`<image ${quoted(token.href, token.title, token.text)}>`);
      case "br":
        return run("<br>");
      // a list with blank lines puts the checkbox inside the text; its item already says whether it is checked
      case "checkbox":
        return [];
      case "strong":
      case "em":
      case "del":
        return inlineRuns(token.tokens, [...marks, token.type]);
      case "link":
        return inlineRuns(token.tokens, [...marks, `link ${quoted(token.href, token.title)}`]);
      default:
        return run(`<${token.type} ${token.tokens ? inline(token.tokens) : quoted(token.text)}>`);
    }
  });
}

/** The runs between the first and the last one with something to read: a space at the edge of a block says nothing. */
function visibleRuns(runs: Run[]) {
  const isVisible = (run: Run) => run.text.trim() !== "";
  return runs.slice(runs.findIndex(isVisible), runs.findLastIndex(isVisible) + 1);
}

function inline(tokens: MarkdownToken[] | undefined) {
  let written = "";
  let marks = "";
  for (const run of visibleRuns(inlineRuns(tokens))) {
    if (run.marks !== marks) written += `<${run.marks}>`;
    marks = run.marks;
    written += run.text;
  }
  return written.replace(/[ \t\r\n]+/g, " ").replace(/^ | $| ?(<br>) ?/g, "$1");
}

function paragraph(tokens: MarkdownToken[] | undefined) {
  const text = inline(tokens);
  return text === "\u00a0" || text === "&nbsp;" ? "" : block("p", text);
}

function item(token: MarkdownToken) {
  const checked = token.type === "taskItem" || token.task ? Boolean(token.checked) : "";
  const content = token.type === "taskItem" ? paragraph(token.tokens) + markdownMeaning(token.nestedTokens) : markdownMeaning(token.tokens);
  return `<item ${checked}>${content}</>`;
}

function tableRow(cells: MarkdownToken[]) {
  return `<row>${cells.map((cell) => `<cell>${inline(cell.tokens)}</>`).join("")}</>`;
}

/** What the tokens say, without the spelling Markdown leaves free: list markers, numbering, blank lines, wrapping and mark order. */
export function markdownMeaning(tokens: MarkdownToken[] | undefined): string {
  return (tokens ?? [])
    .map((token) => {
      switch (token.type) {
        case "space":
        case "def":
        case "checkbox":
          return "";
        case "text":
          return paragraph(token.tokens ?? [token]);
        case "paragraph":
          return paragraph(token.tokens);
        case "heading":
          return block(`h${token.depth}`, inline(token.tokens));
        case "code":
          return `<pre ${quoted(token.lang, token.text)}>`;
        case "list":
        case taskListToken:
          return `${token.ordered ? `<numbered from ${token.start}>` : ""}${(token.items ?? []).map(item).join("")}`;
        case "table":
          return `<table ${quoted(token.align)}>${[token.header, ...token.rows].map(tableRow).join("")}</>`;
        default:
          return `<${token.type}>${token.tokens ? markdownMeaning(token.tokens) : quoted(token.text)}</>`;
      }
    })
    .join("");
}
