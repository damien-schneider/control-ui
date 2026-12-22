import { describe, expect, test } from "bun:test";
import { getSchema } from "@tiptap/core";
import { createMarkdownCodec, markdownExtensions, richDocument } from "./extensions";

const codec = createMarkdownCodec();
const schema = getSchema(markdownExtensions());

function save(markdown: string) {
  const document = schema.nodeFromJSON(codec.parse(markdown));
  document.check();
  return codec.serialize(document.toJSON());
}

const visit = (markdown: string) => ({ isRich: richDocument(markdown, codec) !== null, saved: save(markdown) });

const table = "| a   |\n| --- |";

describe("a table keeps its place through repeated saves", () => {
  test.each([
    ["two tables", `${table}\n\n${table}`],
    ["between text", `text\n\n${table}\n\ntext`],
    ["in a quote", "> text\n>\n> | a   |\n> | --- |\n>\n> text"],
    ["in a bullet", "- text\n\n  | a   |\n  | --- |\n\n  text"],
    ["under a quote in a bullet", "- text\n  > quote\n\n  | a   |\n  | --- |"],
    ["above a rule in a bullet", "- text\n\n  | a   |\n  | --- |\n\n  ---"],
    ["above bullets in a task", "- [ ] text\n\n  | a   |\n  | --- |\n\n  - b"],
    ["straight inside a bullet", "-\n  | a   |\n  | --- |"],
    ["a pipe in code", "| a      |\n| ------ |\n| `b\\|c` |"],
  ])("%s", (_name, markdown) => {
    expect(visit(markdown)).toEqual({ isRich: true, saved: markdown });
  });
});

describe("a malformed table is saved without losing text", () => {
  test.each([
    ["cells missing", "| a | b |\n|-|-|\n| c |", "| a   | b   |\n| --- | --- |\n| c   |     |"],
    ["empty cells to spare", "| a |\n|-|\n| b | |", "| a   |\n| --- |\n| b   |"],
    ["no pipes around it", "a | b\n:-|-:\nc | d", "| a   | b   |\n| :--- | ---: |\n| c   | d   |"],
    ["spaces after its rows", "| a | \n| - | \n| b | ", "| a   |\n| --- |\n| b   |"],
    ["a pipe left bare in code", "| a |\n|-|\n| `b|c` |", "| a      |\n| ------ |\n| `b\\|c` |"],
    ["a number right under it", "| a |\n|-|\n1. b", `${table}\n\n1. b`],
    ["a second one with too few delimiters", `${table}\n\n| b | c |\n|-|`, `${table}\n\n| b | c |\n|-|`],
  ])("%s", (_name, markdown, saved) => {
    expect(visit(markdown)).toEqual({ isRich: true, saved });
    expect(visit(saved)).toEqual({ isRich: true, saved });
  });
});

describe("text that only resembles a table or a task stays as typed", () => {
  test.each([
    ["pipes without a header", "||\n||-"],
    ["more delimiters than cells", "a | b\n-|-|-"],
    ["fewer delimiters than cells", "a | b | c\n-|-"],
    ["code with a pipe right under a bullet", "- a\n`|`||\n|-"],
    ["a checkbox further on", "a- \\[ \\] b"],
    ["an escaped task", "\\- \\[ \\] a"],
  ])("%s", (_name, markdown) => {
    expect(visit(markdown)).toEqual({ isRich: true, saved: markdown });
  });
});

describe("a table the rich view would change opens as source", () => {
  test.each([
    ["more cells than the header", "| a |\n|-|\n| b | c |"],
    ["more cells than the header, in a quote", "> | a |\n> |-|\n> | b | c |"],
    ["a row outside the bullet that holds the table", "- | a |\n  |-|\n| b |"],
    ["delimiters outside the bullet that holds the header", "-    a|\n-|"],
    ["a header outside the empty task above it", "- - [ ] \na\n-|"],
    ["a tab after the delimiters", "a|\\\n-|-|\t"],
  ])("%s", (_name, markdown) => {
    expect(richDocument(markdown, codec)).toBeNull();
  });
});
