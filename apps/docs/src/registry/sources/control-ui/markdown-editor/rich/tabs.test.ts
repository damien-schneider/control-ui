import { describe, expect, test } from "bun:test";
import type { JSONContent } from "@tiptap/core";
import { createMarkdownCodec, richDocument } from "./extensions";

const codec = createMarkdownCodec();

function* textsIn(node: JSONContent): Generator<string> {
  if (node.type === "hardBreak") yield "<br>";
  if (node.text !== undefined) yield node.text;
  for (const child of node.content ?? []) yield* textsIn(child);
}

const texts = (markdown: string) => Array.from(textsIn(codec.parse(markdown)));
const saved = (markdown: string) => {
  const document = richDocument(markdown, codec);
  return document && codec.serialize(document);
};

describe("code keeps its tabs", () => {
  test.each([
    ["in a bullet", "- build\n\n  ```\n  all:\n  \tgo build\t./...\n  ```", "all:\n\tgo build\t./..."],
    ["in a numbered step", "1. build\n\n   ```\n   \ta\tb\n   ```", "\ta\tb"],
    ["in a step indented with a tab", "1. build\n\n\t```\n\t\ta\tb\n\t```", "\ta\tb"],
    ["in a nested bullet", "- a\n  - b\n\n    ```\n    \tc\n    ```", "\tc"],
    ["in a task", "- [ ] build\n\n  ```\n  \ta\tb\n  ```", "\ta\tb"],
    ["in a quote in a bullet", "- > ```\n  > \ta\n  > ```", "\ta"],
    ["indented instead of fenced", "- a\n\n      b\tc", "b\tc"],
    ["beside a tab that ends the line", "- a\n\n  ```\n  b\t\n  c\n  ```", "b\t\nc"],
    ["in inline code", "- run `a\tb` now", "a\tb"],
    ["in bold inline code", "- run **`a\tb`** now", "a\tb"],
    ["outside a list", "```\n\ta\tb\t\n```", "\ta\tb\t"],
  ])("%s", (_name, markdown, code) => {
    expect(texts(markdown)).toContain(code);
    const again = saved(markdown);
    expect(again).toContain("\t");
    expect(texts(again ?? "")).toContain(code);
  });
});

describe("a tab at the end of a line is no line break", () => {
  test.each([
    ["in a bullet", "- a\t\n  b"],
    ["after a space", "- a \t\n  b"],
    ["before a space", "- a\t \n  b"],
    ["further down a bullet", "- z a\n  b\t\n  c"],
    ["in a number", "1. a\t\n   b"],
    ["in a task", "- [ ] a\t\n  b"],
    ["in a bullet in a quote", "> - a\t\n>   b"],
    ["with Windows line ends", "- a\t\r\n  b"],
    ["in a paragraph", "a\t\nb"],
  ])("%s", (_name, markdown) => {
    expect(texts(markdown)).not.toContain("<br>");
    expect(saved(markdown)).not.toBeNull();
  });

  test("two spaces after it still are one", () => {
    expect(texts("- a\t  \n  b")).toContain("<br>");
  });
});

test("a document that already holds the stand-in for a tab opens unchanged", () => {
  expect(texts("- \uE009 `a`")).toContain("\uE009 ");
});
