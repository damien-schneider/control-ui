import { describe, expect, spyOn, test } from "bun:test";
import { CODE_VARIABLE_PREFIX, highlightToTokens, mergeCodeTokenLineWithEmphasis, normalizeLanguage } from "./code-tokens";

describe("normalizeLanguage", () => {
  test("maps aliases to a supported grammar", () => {
    expect(normalizeLanguage("ts")).toBe("typescript");
    expect(normalizeLanguage("TSX")).toBe("tsx");
    expect(normalizeLanguage("sh")).toBe("bash");
    expect(normalizeLanguage("diff")).toBe("diff");
  });

  test("returns undefined for unknown or empty", () => {
    expect(normalizeLanguage("brainfuck")).toBeUndefined();
    expect(normalizeLanguage(null)).toBeUndefined();
    expect(normalizeLanguage(undefined)).toBeUndefined();
    expect(normalizeLanguage("constructor")).toBeUndefined();
  });
});

describe("highlightToTokens", () => {
  test("concurrent requests for the same source share the expensive tokenization", async () => {
    const code = Array.from({ length: 200 }, (_, index) => `export const sharedValue${index} = ${index};`).join("\n");
    const results = await Promise.all(Array.from({ length: 12 }, (_, index) => highlightToTokens(code, index % 2 ? "ts" : "typescript")));
    expect(results[0]).toHaveLength(200);
    expect(new Set(results).size).toBe(1);
  });

  test("returns null for an unknown language (plain-text fallback)", async () => {
    expect(await highlightToTokens("hello", "brainfuck")).toBeNull();
  });

  test("colors tokens with CSS variables driven by the skin, not baked hex", async () => {
    const lines = await highlightToTokens("const x = 1;", "ts");
    expect(lines).not.toBeNull();
    const colors = (lines ?? []).flat().flatMap((token) => (token.style?.color ? [token.style.color] : []));
    expect(colors.length).toBeGreaterThan(0);
    expect(colors.every((color) => color.startsWith(`var(${CODE_VARIABLE_PREFIX}`))).toBe(true);
  });

  test("a device too slow for its first lines still gets the colors a fast one does", async () => {
    const code = 'import { slow } from "./slow";\nexport const first = slow("first");';
    const expected = await highlightToTokens(code, "tsx");
    let now = Date.now();
    const clock = spyOn(Date, "now").mockImplementation(() => {
      now += 60_000;
      return now;
    });
    try {
      const slow = await highlightToTokens(`${code}\n`, "tsx");
      expect(slow?.slice(0, 2)).toEqual(expected?.slice(0, 2));
    } finally {
      clock.mockRestore();
    }
  });

  test("a line long enough to stall the page is left plain", async () => {
    const bundle = `const x="${"a;".repeat(20_000)}";`;
    const [bundled, next] = (await highlightToTokens(`${bundle}\nconst y = 1;`, "js")) ?? [];
    expect(bundled).toEqual([{ content: bundle }]);
    expect(next?.[0]).toEqual({ content: "const", style: { color: "var(--code-token-keyword)" } });
  });

  test("preserves line structure and content", async () => {
    const lines = await highlightToTokens("const a = 1;\nconst b = 2;", "ts");
    expect(lines).toHaveLength(2);
    expect((lines ?? [])[0].map((token) => token.content).join("")).toBe("const a = 1;");
  });

  test("a fence inside markdown is colored by its own grammar", async () => {
    const lines = await highlightToTokens("# Title\n\n```py\ndef total(): pass\n```", "md");
    const keyword = (lines ?? []).flat().find((token) => token.content.trim() === "def");
    expect(keyword?.style?.color).toBe(`var(${CODE_VARIABLE_PREFIX}token-keyword)`);
  });

  test("second call is served from cache (identical result)", async () => {
    const a = await highlightToTokens("let y = 2;", "ts");
    const b = await highlightToTokens("let y = 2;", "ts");
    expect(a).toBe(b);
  });
});

describe("mergeCodeTokenLineWithEmphasis", () => {
  test("preserves syntax style when an emphasis boundary splits a token", () => {
    const functionStyle = { color: "var(--code-token-function)" };
    const runs = mergeCodeTokenLineWithEmphasis(
      "input.trim()",
      [
        { content: "input.trim", style: functionStyle },
        { content: "()", style: { color: "var(--code-foreground)" } },
      ],
      [
        { text: "input.", emphasis: false },
        { text: "trim()", emphasis: true },
      ],
    );

    expect(runs.map((run) => run.content).join("")).toBe("input.trim()");
    expect(runs.find((run) => run.content === "trim")).toEqual({ content: "trim", style: functionStyle, emphasis: true, start: 6 });
  });

  test("keeps emphasis when syntax tokens are missing or invalid", () => {
    const segments = [
      { text: "before", emphasis: false },
      { text: " after", emphasis: true },
    ];

    expect(mergeCodeTokenLineWithEmphasis("before after", null, segments)).toEqual([
      { content: "before", emphasis: false, start: 0 },
      { content: " after", emphasis: true, start: 6 },
    ]);
    expect(
      mergeCodeTokenLineWithEmphasis("before after", [{ content: "wrong" }], segments)
        .map((run) => run.content)
        .join(""),
    ).toBe("before after");
  });
});
