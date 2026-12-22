import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { SkinProvider } from "@/components/control-ui/skin-provider";
import { ScrollArea } from "./scroll-area";

test("scrollbar behavior uses neutral defaults without a skin", () => {
  const html = renderToStaticMarkup(<ScrollArea>Content</ScrollArea>);
  expect(html).toContain('data-scrollbar-gutter="auto"');
  expect(html).not.toContain('data-slot="scrollbar"');
});

test("skins can reserve visible tracks and instances can override either default", () => {
  const skin = { scrollAreaScrollbarGutter: "stable", scrollAreaScrollbarVisibility: "always" } as const;
  const html = renderToStaticMarkup(
    <SkinProvider skin={skin}>
      <ScrollArea lockAxis="x">Content</ScrollArea>
    </SkinProvider>,
  );
  expect(html).toContain('data-scrollbar-gutter="stable"');
  expect(html).toContain('data-visibility="always"');
  expect(html).not.toContain('data-orientation="horizontal"');

  const overrideVisibility = renderToStaticMarkup(
    <SkinProvider skin={skin}>
      <ScrollArea scrollbarVisibility="hover">Content</ScrollArea>
    </SkinProvider>,
  );
  expect(overrideVisibility).toContain('data-scrollbar-gutter="stable"');
  expect(overrideVisibility).toContain('data-visibility="hover"');
  expect(overrideVisibility).not.toContain('data-visibility="always"');

  const overrideGutter = renderToStaticMarkup(
    <SkinProvider skin={skin}>
      <ScrollArea scrollbarGutter="auto">Content</ScrollArea>
    </SkinProvider>,
  );
  expect(overrideGutter).toContain('data-scrollbar-gutter="auto"');
  expect(overrideGutter).not.toContain('data-slot="scrollbar"');
});

test("skins can add stepping buttons to each track and instances can opt out", () => {
  const skin = { scrollAreaScrollbarGutter: "stable", scrollAreaScrollbarButtons: true } as const;
  const html = renderToStaticMarkup(
    <SkinProvider skin={skin}>
      <ScrollArea lockAxis="x">Content</ScrollArea>
    </SkinProvider>,
  );
  expect(html).toContain("data-buttons");
  expect(html.match(/data-slot="scrollbar-button"/g)).toHaveLength(2);

  const optOut = renderToStaticMarkup(
    <SkinProvider skin={skin}>
      <ScrollArea lockAxis="x" scrollbarButtons={false}>
        Content
      </ScrollArea>
    </SkinProvider>,
  );
  expect(optOut).not.toContain('data-slot="scrollbar-button"');
});

test("root style stays on the root so it cannot override the computed thumb size", () => {
  const html = renderToStaticMarkup(
    <ScrollArea scrollbarGutter="stable" style={{ height: 240 }}>
      Content
    </ScrollArea>,
  );
  const thumbs = html.match(/<div[^>]*data-slot="thumb"[^>]*>/g) ?? [];
  expect(html.match(/<div[^>]*data-slot="root"[^>]*>/)?.[0]).toContain("height:240px");
  expect(thumbs).toHaveLength(2);
  for (const thumb of thumbs) expect(thumb).not.toContain("240px");
});

test("an area that does not scroll leaves its content to the layout around it, in the same elements", () => {
  const elements = (html: string) => html.replace(/<(\/?\w+)[^>]*>/g, "<$1>");
  const render = (scrolls: boolean) =>
    renderToStaticMarkup(
      <ScrollArea scrolls={scrolls} blur aria-label="Threads" className="flex-1" viewportProps={{ tabIndex: 0 }}>
        <p>Content</p>
      </ScrollArea>,
    );
  const withoutScrolling = render(false);
  const upToContent = (html: string) => elements(html).split("Content")[0];

  expect(upToContent(withoutScrolling)).toBe(upToContent(render(true)));
  expect(withoutScrolling.match(/class="[^"]*\bcontents\b[^"]*"/g)).toHaveLength(3);
  expect(withoutScrolling).not.toMatch(/data-slot|data-control|data-scroll-area-viewport|tabindex|overflow:scroll|flex-1/);
});
