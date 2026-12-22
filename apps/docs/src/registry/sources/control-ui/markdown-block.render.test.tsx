import { describe, expect, test } from "bun:test";
import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { MarkdownBlock, MarkdownBlockContent, MarkdownBlockTitle } from "./markdown-block";

const iconSlot = 'data-slot="title-icon"';

describe("MarkdownBlockTitle icon", () => {
  test("shows MD unless the caller replaces or drops it", () => {
    expect(renderToString(<MarkdownBlockTitle />)).toMatch(/title-icon"[^>]*>MD</);

    const replaced = renderToString(<MarkdownBlockTitle icon="README" />);
    expect(replaced).toMatch(/title-icon"[^>]*>README</);
    expect(replaced).not.toContain(">MD<");

    expect(renderToString(<MarkdownBlockTitle icon={null}>Notes</MarkdownBlockTitle>)).not.toContain(iconSlot);
  });
});

test("the content scrolls sideways only when it is not the rendered Markdown, whose tables and code scroll themselves", () => {
  const block = (content: ReactNode) =>
    renderToString(
      <MarkdownBlock code="# Title">
        <MarkdownBlockContent>{content}</MarkdownBlockContent>
      </MarkdownBlock>,
    );
  expect(block(undefined)).toContain('data-lock-axis="x"');
  expect(block(<table />)).not.toContain('data-lock-axis="x"');
});
