import { describe, expect, test } from "bun:test";
import { EditorState } from "@codemirror/state";
import { cellInput } from "./cell-editor";
import { parseTable } from "./table-model";

/** Replaces the text between the two markers, or at the single one, and shows the cell with its caret. */
function edit(marked: string, insert: string) {
  const [before = "", ...rest] = marked.split("‸");
  const selected = rest.length > 1 ? (rest[0] ?? "") : "";
  const doc = before + rest.join("");
  const { state } = EditorState.create({ doc, extensions: cellInput }).update({
    changes: { from: before.length, to: before.length + selected.length, insert },
    selection: { anchor: before.length + insert.length },
  });
  const text = state.doc.toString();
  const { head } = state.selection.main;
  return `${text.slice(0, head)}‸${text.slice(head)}`;
}

describe("typing in a table cell", () => {
  test("escapes pipes and flattens lines", () => {
    expect(edit("a‸", "|")).toBe("a\\|‸");
    expect(edit("a‸b", "x\ny|z")).toBe("ax y\\|z‸b");
  });

  test("a pipe typed after an escape stays escaped", () => {
    expect(edit("a\\‸", "|")).toBe("a\\|‸");
  });

  test.each([
    ["deleting the backslash of an escaped pipe", "a‸\\‸|b", "", "a‸\\|b"],
    ["deleting the text and the backslash before a pipe", "‸a\\‸|b", "", "‸\\|b"],
    ["typing a backslash between an escape and its pipe", "a\\‸|b", "\\", "a\\\\‸\\|b"],
  ])("%s keeps the row whole", (_name, marked, insert, expected) => {
    const result = edit(marked, insert);
    expect(result).toBe(expected);
    expect(parseTable(`| ${result} | end |\n| --- | --- |`)?.columns).toBe(2);
  });
});
