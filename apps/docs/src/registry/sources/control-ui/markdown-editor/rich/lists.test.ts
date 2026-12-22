import { describe, expect, test } from "bun:test";
import { getSchema, type JSONContent } from "@tiptap/core";
import { createMarkdownCodec, markdownExtensions, richDocument } from "./extensions";

const codec = createMarkdownCodec();
const schema = getSchema(markdownExtensions());

function reopen(markdown: string) {
  const document = schema.nodeFromJSON(codec.parse(markdown));
  document.check();
  return codec.serialize(document.toJSON());
}

const visit = (markdown: string) => ({ isRich: richDocument(markdown, codec) !== null, saved: reopen(markdown) });

/** The document as nested lists of block types, so a test shows which item holds what. */
type Outline = string | [string, ...Outline[]];

function outline(node: JSONContent): Outline {
  const type = node.type ?? "";
  if (type === "paragraph" || type === "heading") {
    const text = (node.content ?? []).map((child) => (child.type === "hardBreak" ? "<br>" : (child.text ?? ""))).join("");
    return text.replace(/\s+/g, " ").trim();
  }
  return node.content ? [node.attrs?.checked ? `${type} done` : type, ...node.content.map(outline)] : type;
}

const outlineOf = (markdown: string) => (codec.parse(markdown).content ?? []).map(outline);

describe("a break inside a list item stays a break", () => {
  test.each([
    ["at the end of a bullet", "- a\n\n  ---", "- a\n\n  ---"],
    ["between two paragraphs of a bullet", "- a\n\n  ---\n\n  b", "- a\n\n  ---\n\n  b"],
    ["written with asterisks", "- a\n\n  ***", "- a\n\n  ---"],
    ["written with asterisks right under the text", "- a\n  ***\n  b", "- a\n\n  ---\n\n  b"],
    ["in an asterisk list", "* a\n\n  ---\n* b", "- a\n\n  ---\n- b"],
    ["in a plus list", "+ a\n\n  ***\n+ b", "- a\n\n  ---\n- b"],
    ["in a number", "1. a\n\n   ---\n\n   b\n2. c", "1. a\n\n   ---\n\n   b\n2. c"],
    ["in a number right under the text", "1. a\n   ***\n   b", "1. a\n\n   ---\n\n   b"],
    ["in a two-digit number", "9. a\n10. b\n\n    ---", "9. a\n10. b\n\n    ---"],
    ["in a nested bullet", "- a\n  - b\n\n    ---\n- c", "- a\n  - b\n  \n    ---\n- c"],
    ["in a bullet below a number", "1. a\n   - b\n\n     ---\n2. c", "1. a\n   - b\n   \n     ---\n2. c"],
    ["in a number below a bullet", "- a\n  1. b\n\n     ***\n- c", "- a\n  1. b\n  \n     ---\n- c"],
    ["twice in a row", "- a\n\n  ***\n  ***", "- a\n\n  ---\n  ---"],
    ["before a nested list", "- a\n\n  ---\n  - b", "- a\n\n  ---\n  - b"],
    ["after a nested list", "- a\n  - b\n\n  ---", "- a\n  - b\n  ---"],
    ["after a wrapped bullet", "- a\n  b\n\n  ---", "- a\nb\n\n  ---"],
    ["with Windows line ends", "- a\r\n\r\n  ---\r\n\r\n  b\r\n", "- a\n\n  ---\n\n  b"],
    ["first in a bullet", "- ***\n  a", "-\n  ---\n\n  a"],
    ["first in an asterisk bullet", "* ---\n  a", "-\n  ---\n\n  a"],
    ["first in a number", "1. ---\n   a", "1.\n   ---\n\n   a"],
    ["first in a nested bullet", "- a\n  - ***\n    b", "- a\n  - &nbsp;\n  \n    ---\n  \n    b"],
    ["in a task", "- [ ] a\n\n  ---\n\n  b", "- [ ] a\n\n  ---\n\n  b"],
    ["in a finished task right under the text", "- [x] a\n  ***", "- [x] a\n\n  ---"],
    ["in a wrapped task", "- [ ] a\n  b\n\n  ---", "- [ ] a\n  b\n\n  ---"],
    ["in a bullet below a task", "- [ ] a\n  - b\n\n    ---", "- [ ] a\n  - b\n  \n    ---"],
    ["in a list in a quote", "> - a\n>\n>   ---\n>\n>   b", "> - a\n>\n>   ---\n>\n>   b"],
  ])("%s", (_name, markdown, saved) => {
    expect(JSON.stringify(outlineOf(markdown))).toContain("horizontalRule");
    expect(outlineOf(saved)).toEqual(outlineOf(markdown));
    expect(visit(markdown)).toEqual({ isRich: true, saved });
    expect(visit(saved)).toEqual({ isRich: true, saved });
  });

  test("it belongs to the item it is indented under", () => {
    expect(outlineOf("- a\n\n  ---\n\n  b\n- c")).toEqual([["bulletList", ["listItem", "a", "horizontalRule", "b"], ["listItem", "c"]]]);
    expect(outlineOf("- a\n  - b\n\n    ---")).toEqual([
      ["bulletList", ["listItem", "a", ["bulletList", ["listItem", "b", "horizontalRule"]]]],
    ]);
    expect(outlineOf("- a\n\n---\n\n- b")).toEqual([
      ["bulletList", ["listItem", "a"]],
      "horizontalRule",
      ["bulletList", ["listItem", "b"]],
    ]);
  });

  test("a break inserted under empty text in an item reopens as a break", () => {
    const rule = { type: "horizontalRule" };
    const empty = { type: "paragraph" };
    const text = { type: "paragraph", content: [{ type: "text", text: "a" }] };
    for (const [list, item] of [
      ["bulletList", "listItem"],
      ["orderedList", "listItem"],
      ["taskList", "taskItem"],
    ]) {
      for (const content of [
        [text, rule, empty],
        [empty, rule],
        [text, empty, rule],
      ]) {
        const saved = codec.serialize({ type: "doc", content: [{ type: list, content: [{ type: item, content }] }] });
        expect(JSON.stringify(outlineOf(saved))).toContain("horizontalRule");
        expect(codec.serialize(codec.parse(saved))).not.toContain("#");
      }
    }
  });

  test.each([
    ["in a bullet", "- text\n  ---"],
    ["in a bullet that goes on", "- text\n  ---\n  more"],
    ["in a number", "1. text\n   ---"],
    ["in a nested bullet", "- a\n  - text\n    ---"],
    ["in a task", "- [ ] text\n  ---"],
    ["in a wrapped, finished task", "- [x] text\n  more\n  ---"],
    ["in a task below a bullet", "- a\n  - [ ] text\n    ---"],
    ["in a task after a bullet", "- a\n- [ ] text\n  ---"],
    ["in a task after a bullet and a blank line", "- a\n\n- [ ] text\n  ---"],
    ["in a task between others", "- [ ] a\n\n- [ ] text\n  ---\n\n- [ ] b"],
    ["in a task whose text is indented further", "- [ ] text\n    more\n  ---"],
    ["in a task whose text is not indented", "- [ ] text\nmore\n  ---"],
    ["in a task with a double underline", "- [ ] text\n  ==="],
  ])("text over dashes is a heading, not a break, so it opens as source: %s", (_name, markdown) => {
    expect(richDocument(markdown, codec)).toBeNull();
  });
});

describe("a wrapped task stays one paragraph", () => {
  test.each([
    ["indented", "- [ ] first line\n  second line", "- [ ] first line\n  second line"],
    ["finished", "- [x] first line\n  second line", "- [x] first line\n  second line"],
    ["not indented", "- [ ] first line\nsecond line", "- [ ] first line\n  second line"],
    ["finished and not indented", "- [x] first line\nsecond line", "- [x] first line\n  second line"],
    ["over several lines", "- [ ] a\nb\n  c\nd", "- [ ] a\n  b\n  c\n  d"],
    ["indented past the text", "- [ ] a\n      b", "- [ ] a\n  b"],
    ["in an asterisk list", "* [ ] a\nb\n* [x] c\n  d", "- [ ] a\n  b\n- [x] c\n  d"],
    ["in a plus list", "+ [X] a\nb", "- [x] a\n  b"],
    ["inside bold", "- [ ] a **bold\n  text** end", "- [ ] a **bold\n  text** end"],
    ["inside bold and not indented", "- [ ] a **bold\ntext** end", "- [ ] a **bold\n  text** end"],
    ["inside a link", "- [x] [the\ndocs](https://example.com)", "- [x] [the\n  docs](https://example.com)"],
    ["inside code", "- [ ] `a\nb` c", "- [ ] `a b` c"],
    ["after a hard break", "- [ ] a  \nb", "- [ ] a  \n  b"],
    ["between other tasks", "- [ ] a\nb\n- [x] c\nd\n- [ ] e", "- [ ] a\n  b\n- [x] c\n  d\n- [ ] e"],
    ["before another paragraph", "- [ ] a\nb\n\n  c", "- [ ] a\n  b\n\n  c"],
    ["before a nested list", "- [ ] a\nb\n  - c", "- [ ] a\n  b\n  - c"],
    ["before text outside the list", "- [ ] a\nb\n\nc", "- [ ] a\n  b\n\nc"],
    ["in a nested task", "- [ ] a\n  - [x] b\n    c", "- [ ] a\n  - [x] b\n    c"],
    ["in a nested task and indented less", "- [ ] a\n  - [x] b\n  c", "- [ ] a\n  - [x] b\n    c"],
    ["in a nested task and not indented", "- [ ] a\n  - [x] b\nc\n- [ ] d", "- [ ] a\n  - [x] b\n    c\n- [ ] d"],
    ["in a task below a bullet", "- a\n  - [ ] b\n    c", "- a\n  - [ ] b\n    c"],
    ["in a task below a number", "1. a\n   - [ ] b\nc", "1. a\n   - [ ] b\n     c"],
    ["in a quote below a task", "- [ ] a\n  > b\nc", "- [ ] a\n  > b\n  > c"],
    ["in a task in a quote", "> - [ ] a\n> b\n>   c", "> - [ ] a\n>   b\n>   c"],
    ["with Windows line ends", "- [ ] a\r\n  b\r\nc\r\n- [x] d\r\n", "- [ ] a\n  b\n  c\n- [x] d"],
    ["after a bullet", "- a\n- [ ] b\n  c", "- a\n\n- [ ] b\n  c"],
    ["after a bullet and not indented", "- a\n- [x] b\nc", "- a\n\n- [x] b\n  c"],
    ["between bullets", "* a\n* [ ] b **c\n  d**\n* e", "- a\n\n- [ ] b **c\n  d**\n\n- e"],
    ["after a bullet, with blocks below it", "- a\n- [ ] b\n  c\n\n  d\n  - e", "- a\n\n- [ ] b\n  c\n\n  d\n  - e"],
    [
      "with a paragraph below a nested task",
      "- a\n- [ ] b\nc\n\n  - [x] d\n\n    e **f** g",
      "- a\n\n- [ ] b\n  c\n  - [x] d\n  \n    e **f** g",
    ],
    ["after a nested bullet", "- x\n  - a\n  - [ ] b\n    c", "- x\n  - a\n  - [ ] b\n    c"],
  ])("%s", (_name, markdown, saved) => {
    expect(outlineOf(saved)).toEqual(outlineOf(markdown));
    expect(visit(markdown)).toEqual({ isRich: true, saved });
    expect(visit(saved)).toEqual({ isRich: true, saved });
  });

  test("the wrapped text joins the task it continues", () => {
    expect(outlineOf("- [ ] a\nb\n- [x] c\n  d")).toEqual([["taskList", ["taskItem", "a b"], ["taskItem done", "c d"]]]);
    expect(outlineOf("- [ ] a\n  - [x] b\n  c")).toEqual([["taskList", ["taskItem", "a", ["taskList", ["taskItem done", "b c"]]]]]);
    expect(outlineOf("- a\n- [x] b\n  c\n- d")).toEqual([
      ["bulletList", ["listItem", "a"]],
      ["taskList", ["taskItem done", "b c"]],
      ["bulletList", ["listItem", "d"]],
    ]);
  });

  test.each([
    ["after a blank line", "- [ ] a\n\nb", "- [ ] a\n\nb"],
    ["a break", "- [ ] a\n---\nb", "- [ ] a\n\n---\n\nb"],
    ["a heading", "- [ ] a\n# b", "- [ ] a\n\n# b"],
    ["a quote", "- [ ] a\n> b", "- [ ] a\n\n> b"],
    ["a number", "- [ ] a\n1. b", "- [ ] a\n\n1. b"],
    ["a bullet", "- [ ] a\n- b", "- [ ] a\n\n- b"],
    ["text under a code block", "- [ ] a\n  ```\n  x\n  ```\nb", "- [ ] a\n  ```\n  x\n  ```\n\nb"],
    ["text under an unclosed code block", "- [ ] a\n  ```\n  x\nb", "- [ ] a\n  ```\n  x\n  ```\n\nb"],
    ["text under a nested heading", "- [ ] a\n\n  # h\nb", "- [ ] a\n  # h\n\nb"],
    ["the next task list", "- [ ] a\n\n- [ ] b", "- [ ] a\n\n- [ ] b"],
  ])("what does not continue the task stays outside it: %s", (_name, markdown, saved) => {
    expect(outlineOf(markdown).length).toBeGreaterThan(1);
    expect(visit(markdown)).toEqual({ isRich: true, saved });
    expect(visit(saved)).toEqual({ isRich: true, saved });
  });

  test("text under a table in a task is not part of the task", () => {
    const table = "  | b | c |\n  | - | - |\n  | d | e |";
    expect(outlineOf(`- [ ] a\n\n${table}\nf`).at(-1)).toBe("f");
    expect(outlineOf(`- [ ] a\n${table}\nf`).at(-1)).toBe("f");
  });
});

describe("a deep or long task list opens in time", () => {
  const nestedTasks = (depth: number, wrapped: string) =>
    Array.from({ length: depth }, (_, level) => `${"  ".repeat(level)}- [ ] t${level}${wrapped}`).join("\n");

  test.each([
    ["200 tasks in each other", nestedTasks(200, "")],
    ["100 tasks in each other, each wrapped at the margin", nestedTasks(100, "\nwrapped")],
    ["400 tasks set apart, each wrapped at the margin", "- [ ] t\nwrapped\n\n".repeat(400).trimEnd()],
  ])("%s", (_name, markdown) => {
    const start = performance.now();
    expect(richDocument(markdown, codec)).not.toBeNull();
    expect(performance.now() - start).toBeLessThan(4000);
  });

  test("text wrapped at the margin stays in the innermost task", () => {
    expect(reopen(nestedTasks(3, "\nwrapped"))).toBe("- [ ] t0\n  wrapped\n  - [ ] t1\n    wrapped\n    - [ ] t2\n      wrapped");
  });
});

describe("a link definition beside a task", () => {
  test("text right under a task defines no link", () => {
    expect(outlineOf("- [ ] a\n[b]: https://c.d\n- [ ] e [b]")).toEqual([
      ["taskList", ["taskItem", "a [b]: https://c.d"], ["taskItem", "e [b]"]],
    ]);
  });

  test.each([
    ["below a wrapped task", "- [ ] a\nwrapped\n\n[b]: https://c.d"],
    ["below a blank line with spaces", "- [ ] a\nwrapped\n  \n[b]: https://c.d\n\nend"],
    ["in a wrapped task", "- [ ] a\nwrapped\n\n  [b]: https://c.d"],
  ])("one that nothing uses opens as source instead of getting lost: %s", (_name, markdown) => {
    expect(richDocument(markdown, codec)).toBeNull();
  });
});

describe("a nested list that does not start at 1", () => {
  test.each([
    ["in a number", "1. a\n\n   2. b", "1. a\n\n   2. b"],
    ["in a bullet", "- a\n\n  9. b\n  10. c", "- a\n\n  9. b\n  10. c"],
    ["in a task", "- [ ] a\n\n  3. b", "- [ ] a\n\n  3. b"],
  ])("keeps the blank line that makes it a list: %s", (_name, markdown, saved) => {
    expect(visit(markdown)).toEqual({ isRich: true, saved });
  });
});

describe("a number that stands outside the item above it opens a list", () => {
  test.each([
    ["under a bullet", "- a\n2. b", "- a\n\n2. b"],
    ["under a task", "- [ ] a\n2. b", "- [ ] a\n\n2. b"],
    ["between numbered steps with bullets", "1. a\n- b\n2. c\n- d", "1. a\n\n- b\n\n2. c\n\n- d"],
    ["in a quote", "> - a\n> 2. b", "> - a\n>\n> 2. b"],
    ["above a rule", "- a\n2. b\n  ---", "- a\n\n2. b\n\n---"],
  ])("%s", (_name, markdown, saved) => {
    expect(visit(markdown)).toEqual({ isRich: true, saved });
  });
});

describe("Markdown the editor's parser reads differently from the spec opens as source", () => {
  test.each([
    ["a number other than 1 right under text", "- a\n  9. b"],
    ["a number other than 1 right under a number", "1. a\n   2. b"],
    ["a number one space in under a task", "- [ ] a\n 2. b"],
    ["text back at the margin after a deeper line", "- a\n      b\nc"],
    ["a second paragraph after a deeper line", "2. a\n       b\n\n   c"],
    ["a task indented as code", "    - [x] a"],
    ["a table at the margin under a bullet", "- a\n| b | c |\n| - | - |"],
    ["a table at the margin under a task", "- [ ] a\n| b | c |\n| - | - |"],
  ])("%s", (_name, markdown) => {
    expect(richDocument(markdown, codec)).toBeNull();
  });
});
