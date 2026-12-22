import { describe, expect, test } from "bun:test";
import { getSchema, type JSONContent, Node } from "@tiptap/core";
import { isEditorUrl } from "../url-policy";
import { createMarkdownCodec, hasMarkdownContent, markdownExtensions, richDocument } from "./extensions";

const codec = createMarkdownCodec();
const corpus = [
  "## Project\n\nA **bold**, *italic*, ~~removed~~ and `code` description.",
  "- Parent\n  - Child\n\n1. First\n2. Second",
  "- [x] Shipped\n- [ ] Next\n  - [x] Nested",
  "> A quote\n>\n> With two paragraphs.",
  "```ts\nconst value = '<script>';\nconsole.log(value);\n```",
  '[Example](https://example.com/a?q=1&b=2) and ![Screenshot](https://example.com/image.png "Caption")',
  "| Left | Right |\n| :--- | ---: |\n| **A** | `B` |",
  "A hard break  \nnext line\n\nA new paragraph",
  "Escaped \\*stars\\* and <https://example.com>",
  "![Relative screenshot](/media/screenshot.png)",
  "---\n\nText after a rule.",
];

describe("Markdown storage contract", () => {
  test.each(corpus)("preserves document structure through save and reopen: %s", (markdown) => {
    const parsed = codec.parse(markdown);
    expect(() => getSchema(markdownExtensions()).nodeFromJSON(parsed).check()).not.toThrow();
    const stored = codec.serialize(parsed);
    expect(codec.parse(stored)).toEqual(parsed);
    expect(richDocument(stored, codec)).not.toBeNull();
  });

  test("keeps HTML and unsafe media in source mode instead of discarding content", () => {
    for (const markdown of ["<details><summary>More</summary>Hidden</details>", "![Local](blob:temporary)", "[Bad](javascript:alert)"]) {
      expect(richDocument(markdown, codec)).toBeNull();
    }
  });

  test("a custom URL policy keeps relative links editable without widening images", () => {
    const relativeLinks = (url: string, kind: "link" | "image") =>
      (kind === "link" && !url.includes(":")) || isEditorUrl(url, kind === "image");
    const fileCodec = createMarkdownCodec({ isUrlAllowed: relativeLinks });
    const markdown = "See [the form guide](references/forms.md).";
    expect(richDocument(markdown, codec)).toBeNull();
    expect(richDocument(markdown, fileCodec, relativeLinks)).not.toBeNull();
    expect(fileCodec.serialize(fileCodec.parse(markdown))).toBe(markdown);
    expect(richDocument("![Chart](assets/chart.png)", fileCodec, relativeLinks)).toBeNull();
  });

  test("extra extensions join the schema the codec parses with", () => {
    const Callout = Node.create({ name: "callout", group: "block", content: "inline*" });
    const names = getSchema(markdownExtensions({ extensions: [Callout] })).spec.nodes;
    expect(names.get("callout")).toBeDefined();
    expect(getSchema(markdownExtensions()).spec.nodes.get("callout")).toBeUndefined();
  });

  test("only persistent, safe URLs can be inserted", () => {
    for (const url of [
      "javascript:alert(1)",
      "data:image/png;base64,AAAA",
      "blob:temporary",
      "//external.example/x",
      "/\\external",
      "vbscript:msgbox(1)",
      "java\tscript:alert(1)",
      "\u0001javascript:alert(1)",
      "/a\u007fb",
      "https:\n//x.test",
    ]) {
      expect(isEditorUrl(url, true)).toBe(false);
    }
    expect(isEditorUrl("https://example.com/a.png", true)).toBe(true);
    expect(isEditorUrl("/media/a.png", true)).toBe(true);
    expect(isEditorUrl("mailto:hello@example.com")).toBe(true);
    expect(isEditorUrl("mailto:hello@example.com", true)).toBe(false);
  });

  test("images count as content, empty task lists and upload placeholders do not", () => {
    const schema = getSchema(markdownExtensions());
    expect(hasMarkdownContent(schema.nodeFromJSON(codec.parse("![Screenshot](/media/a.png)")))).toBe(true);
    expect(hasMarkdownContent(schema.nodeFromJSON(codec.parse("- [ ] ")))).toBe(false);
    expect(hasMarkdownContent(schema.nodeFromJSON({ type: "doc", content: [{ type: "imageUpload", attrs: { id: "pending" } }] }))).toBe(
      false,
    );
    expect(codec.serialize({ type: "doc", content: [{ type: "imageUpload", attrs: { id: "pending" } }] })).not.toContain("pending");
  });
});

test("image filenames, captions and parentheses do not break Markdown on reopening", () => {
  const attributes = { src: "https://example.com/a(1).png", alt: "A ] bracket [x]", title: 'A "quoted" caption' };
  const markdown = codec.serialize({ type: "doc", content: [{ type: "paragraph", content: [{ type: "image", attrs: attributes }] }] });
  expect(codec.parse(markdown).content?.[0].content?.[0].attrs).toEqual(attributes);
});

const schema = getSchema(markdownExtensions());
const reopen = (markdown: string) => {
  const document = schema.nodeFromJSON(codec.parse(markdown));
  document.check();
  return codec.serialize(document.toJSON());
};
const paragraph = (...content: JSONContent[]) => ({ type: "paragraph", content });
const text = (value: string, ...marks: string[]): JSONContent => ({ type: "text", text: value, marks: marks.map((type) => ({ type })) });
const save = (...content: JSONContent[]) => codec.serialize(schema.nodeFromJSON({ type: "doc", content }).toJSON());
const reopened = (...content: JSONContent[]) => codec.parse(save(...content));

describe("Markdown survives a save and reopen", () => {
  test.each([
    ["text that looks like a heading", "\\# not a heading"],
    ["text that looks like a numbered list", "2020\\. A year to remember"],
    ["text that looks like a bullet", "\\- not a bullet"],
    ["a code block holding a fence", "````md\n```js\nx\n```\n````"],
    ["a list below a bullet below a number", "1. a\n   - b\n     1. c\n     2. d\n2. e"],
    ["an initial that starts a paragraph", "A. Smith wrote this"],
    ["a linked badge", "[![build](https://example.com/badge.svg)](https://example.com/ci)"],
    ["linked inline code", "[`code`](https://example.com)"],
    ["bold code against plain code", "**`from`**`(value)`"],
    ["struck linked code", "[~~`gone`~~](https://example.com)"],
    ["a line break in a heading", "# One<br>two"],
    ["a heading that ends in a hash", "# Learn C \\#"],
    ["an empty nested bullet", "- a\n  - &nbsp;"],
    ["a refused address typed as text", "see ftp://example.com/file"],
  ])("%s", (_name, markdown) => {
    expect(richDocument(markdown, codec)).not.toBeNull();
    expect(reopen(markdown)).toBe(markdown);
  });

  test("an indented code fence keeps its code", () => {
    expect(reopen("- a\n\n   ```js\n   run()\n   ```")).toContain("run()");
    expect(reopen("  ```js\n  run()\n  ```\n\nafter")).toBe("```js\nrun()\n```\n\nafter");
  });

  test("a line break in a table cell reopens as a line break", () => {
    const cell = (type: string, ...content: JSONContent[]) => ({ type, content });
    const table = {
      type: "table",
      content: [
        { type: "tableRow", content: [cell("tableHeader", paragraph(text("a")))] },
        { type: "tableRow", content: [cell("tableCell", paragraph(text("x"), { type: "hardBreak" }, text("y")))] },
      ],
    };
    const markdown = save(table);
    expect(richDocument(markdown, codec)).not.toBeNull();
    expect(reopen(markdown)).toBe(markdown);
  });

  test("a list cannot be built inside a table cell, which Markdown has no syntax for", () => {
    const list = { type: "bulletList", content: [{ type: "listItem", content: [paragraph(text("a"))] }] };
    const cell = { type: "tableCell", content: [list] };
    expect(() => schema.nodeFromJSON({ type: "table", content: [{ type: "tableRow", content: [cell] }] }).check()).toThrow();
  });

  test("a new bullet or number with no text yet reopens as a list", () => {
    for (const type of ["bulletList", "orderedList"]) {
      const document = reopened({ type, content: [{ type: "listItem", content: [paragraph()] }] });
      expect(document.content?.map((node) => node.type)).toEqual([type]);
    }
  });

  test("a marker after a line break stays text", () => {
    const document = reopened(paragraph(text("total"), { type: "hardBreak" }, text("- 3"), { type: "hardBreak" }, text("===")));
    expect(document.content?.map((node) => node.type)).toEqual(["paragraph"]);
  });

  test("link titles with quotes and addresses with parentheses stay links", () => {
    const attrs = { href: "https://example.com/a(b", title: 'say "hi"' };
    const document = reopened(paragraph({ type: "text", text: "a]b", marks: [{ type: "link", attrs }] }));
    expect(document.content?.[0]?.content?.[0]?.marks?.[0]?.attrs).toEqual(attrs);
  });

  test("line breaks in a row or at the start of a paragraph stay one paragraph", () => {
    const breaks = [paragraph({ type: "hardBreak" }, text("a"), { type: "hardBreak" }, { type: "hardBreak" }, text("b"))];
    expect(reopened(...breaks).content).toEqual(codec.parse(reopen(save(...breaks))).content);
    expect(reopened(...breaks).content?.map((node) => node.content?.map(({ type }) => type))).toEqual([
      ["hardBreak", "text", "hardBreak", "hardBreak", "text"],
    ]);
  });

  test("content the rich view would drop opens as source", () => {
    for (const markdown of ["1. [ ] numbered task", "text\n\n[unused]: https://example.com", "[//]: # (a comment)"]) {
      expect(richDocument(markdown, codec)).toBeNull();
    }
  });
});

describe("the rich view opens a document only when saving it keeps what it says", () => {
  test.each([
    ["text after a code block in a number", "1. a\n   ```\n   x\n   ```\n   **b**", "1. a\n   ```\n   x\n   ```\n\n   **b**"],
    ["text after a code block in a bullet", "- a\n  ```\n  x\n  ```\n  **b**", "- a\n  ```\n  x\n  ```\n\n  **b**"],
    ["text after a code block in a task", "- [ ] a\n  ```\n  x\n  ```\n  **b**", "- [ ] a\n  ```\n  x\n  ```\n\n  **b**"],
    ["text after a quote in a number", "1. a\n   > q\n\n   b", "1. a\n   > q\n\n   b"],
    ["an escaped refused address", "see ftp://example.com/my\\_file", "see ftp://example.com/my\\_file"],
    ["breaks in a row", "a<br><br>b", "a  \n\\\nb"],
    ["breaks in a row in a bullet", "- a<br><br>b", "- a  \n\\\nb"],
    ["breaks in a row in a quote", "> a<br><br>b", "> a  \n> \\\n> b"],
    ["a break that starts a paragraph", "<br>text", "\\\ntext"],
    ["a bullet straight inside a number", "1. - x", "1.\n   - x"],
    ["a bullet straight inside a bullet", "- - x", "-\n  - x"],
    ["a quote straight inside a bullet", "- > q", "-\n  > q"],
    ["a code block straight inside a bullet", "- ```\n  x\n  ```", "-\n  ```\n  x\n  ```"],
    ["a rule in a bullet", "- a\n\n  ***", "- a\n\n  ---"],
    ["other list markers", "* a\n* b\n\n1) c\n1) d", "- a\n- b\n\n1. c\n2. d"],
    ["a list with blank lines", "- a\n\n- b", "- a\n- b"],
    ["an underlined heading", "Title\n===", "# Title"],
    ["a bold link", "**[docs](https://example.com)**", "[**docs**](https://example.com)"],
    ["a space after a link", "Hello [@Sam](/people/sam) ", "Hello [@Sam](/people/sam)"],
    ["a reference link", "[docs][1]\n\n[1]: https://example.com", "[docs](https://example.com)"],
  ])("rich: %s", (_name, markdown, saved) => {
    expect(richDocument(markdown, codec)).not.toBeNull();
    expect(reopen(markdown)).toBe(saved);
    expect(reopen(saved)).toBe(saved);
    expect(richDocument(saved, codec)).not.toBeNull();
  });

  test.each([
    ["a heading in a number", "1. ### Install\n\n   Run\n2. ### Go"],
    ["a heading in a bullet", "- # Install"],
    ["a number straight inside a bullet", "- 1. x"],
    ["a refused address the serializer would escape", "see ftp://example.com/my_file.txt"],
    ["a break that ends a paragraph", "text<br>"],
    ["breaks alone", "<br><br>"],
    ["an empty quote", "a\n\n>"],
    ["code that starts with a space", "use `` ` `` or `  a`"],
  ])("source: %s", (_name, markdown) => {
    expect(richDocument(markdown, codec)).toBeNull();
  });

  test("a refused http address stays as typed", () => {
    const internalOnly = (url: string) => url.startsWith("https://example.com");
    const strict = createMarkdownCodec({ isUrlAllowed: internalOnly });
    expect(richDocument("see https://other.example/a", strict, internalOnly)).not.toBeNull();
    expect(strict.serialize(strict.parse("see https://other.example/a"))).toBe("see https://other.example/a");
    expect(richDocument("see https://other.example/a_b", strict, internalOnly)).toBeNull();
  });
});

test("an extension that parses its own syntax keeps documents using it in the rich view", () => {
  const Keycap = Node.create({
    name: "keycap",
    group: "inline",
    inline: true,
    atom: true,
    addAttributes: () => ({ label: { default: "" } }),
    markdownTokenizer: {
      name: "keycap",
      level: "inline",
      start: "[[",
      tokenize: (source) => {
        const match = /^\[\[([^\]]+)\]\]/.exec(source);
        return match ? { type: "keycap", raw: match[0], text: match[1] } : undefined;
      },
    },
    parseMarkdown: (token, helpers) => helpers.createNode("keycap", { label: token.text }),
    renderMarkdown: (node) => `[[${node.attrs?.label}]]`,
  });
  const extended = createMarkdownCodec({ extensions: [Keycap] });
  expect(richDocument("Press [[Esc]] to close", extended)).not.toBeNull();
  expect(extended.serialize(extended.parse("Press [[Esc]] to close"))).toBe("Press [[Esc]] to close");
});

test("editors with the same options share a codec, so mounting many does not slow parsing down", () => {
  expect(createMarkdownCodec()).toBe(createMarkdownCodec());
});
