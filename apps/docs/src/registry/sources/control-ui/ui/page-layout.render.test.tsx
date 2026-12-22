import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PageLayout, pageScrollModes } from "./page-layout";

const render = (scroll: (typeof pageScrollModes)[number]) =>
  renderToStaticMarkup(
    <PageLayout scroll={scroll}>
      <input />
    </PageLayout>,
  );

test("the content lies in the same elements however the page scrolls, so changing that keeps its state", () => {
  const ancestors = (html: string) => html.split("<input")[0]?.replace(/<(\/?\w+)[^>]*>/g, "<$1>");
  const [first, ...others] = pageScrollModes.map((scroll) => ancestors(render(scroll)));

  expect(first).toContain("<div>");
  for (const other of others) expect(other).toBe(first);
});

test("only an inset page scrolls in an area of its own", () => {
  for (const mark of ['data-control-ui="scroll-area"', "data-scroll-area-viewport", "overflow:scroll"]) {
    expect(pageScrollModes.filter((scroll) => render(scroll).includes(mark))).toEqual(["inset"]);
  }
});
