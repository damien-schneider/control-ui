import type { JSONContent } from "@tiptap/core";
import { strictParser } from "./outline";

/** Stands in for a tab while the editor's parser reads, because that parser turns every tab in a list into spaces. */
const keptTab = "\uE009";

const code = new Set(["CodeText", "InlineCode"]);
const paragraphs = new Set(["Paragraph", "Task"]);
/** Means nothing as a tab, but would be a line break as spaces. */
const tabAtLineEnd = /[ \t]*\t ?(?=\r?\n)/g;

type Edit = { from: number; to: number; insert: string };

function tabEditsInLists(markdown: string): Edit[] {
  const edits: Edit[] = [];
  let listDepth = 0;
  strictParser.parse(markdown).iterate({
    enter({ name, from, to }) {
      if (name === "ListItem") listDepth++;
      if (listDepth === 0 || !(code.has(name) || paragraphs.has(name))) return;
      const [pattern, insert] = code.has(name) ? [/\t/g, keptTab] : [tabAtLineEnd, ""];
      for (const { index, 0: tabs } of markdown.slice(from, to).matchAll(pattern)) {
        edits.push({ from: from + index, to: from + index + tabs.length, insert });
      }
    },
    leave({ name }) {
      if (name === "ListItem") listDepth--;
    },
  });
  return edits.sort((a, b) => a.from - b.from);
}

/** Markdown whose tabs in lists reach the document: those in code as they are, those at the end of a line not at all. */
export function withKeptTabs(markdown: string): string {
  if (!markdown.includes("\t") || markdown.includes(keptTab)) return markdown;
  const parts: string[] = [];
  let copied = 0;
  for (const { from, to, insert } of tabEditsInLists(markdown)) {
    if (from < copied) continue;
    parts.push(markdown.slice(copied, from), insert);
    copied = to;
  }
  return parts.join("") + markdown.slice(copied);
}

export function withTabs(document: JSONContent): JSONContent {
  return JSON.parse(JSON.stringify(document).replaceAll(keptTab, "\\t"));
}
