import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Separator } from "./separator";

test("a class function reads the separator's state", () => {
  const html = renderToStaticMarkup(<Separator orientation="vertical" className={({ orientation }) => `is-${orientation}`} />);
  expect(html).toContain('class="cui-separator shrink-0 h-full w-px is-vertical"');
});
