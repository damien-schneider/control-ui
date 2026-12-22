import { describe, expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { Calendar } from "./calendar";

const month = new Date(2026, 6, 1);

describe("Calendar month pager", () => {
  test("adds no landmark to the page, and its buttons keep their names", () => {
    const html = renderToString(<Calendar defaultMonth={month} />);

    expect(html).toMatch(/<nav[^>]*role="none"/);
    expect(html).not.toMatch(/<nav[^>]*aria-label/);
    expect(html).toContain('aria-label="Go to the Previous Month"');
    expect(html).toContain('aria-label="Go to the Next Month"');
  });

  test("is a landmark when the caller names it", () => {
    const html = renderToString(<Calendar defaultMonth={month} labels={{ labelNav: () => "Delivery month" }} />);

    expect(html).toMatch(/<nav[^>]*aria-label="Delivery month"/);
    expect(html).not.toMatch(/<nav[^>]*role=/);
  });
});
