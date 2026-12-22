import { expect, mock, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

mock.module("server-only", () => ({}));

const { skinsOverviewId } = await import("@/app/(features)/catalog/skins");
const { pageOutline } = await import("@/app/(features)/client/page-links");
const { PagePreviewsProvider } = await import("@/app/(features)/components/previews");
const { utilPagePreviews } = await import("@/app/(features)/components/server-previews");
const { getDocsData } = await import("@/app/(features)/model/data");
const { HookPage } = await import("@/app/(features)/page-templates/hook-page");
const { SkinsOverviewPage } = await import("@/app/(features)/page-templates/skin-page");
const { UtilPage } = await import("@/app/(features)/page-templates/util-page");

const data = getDocsData();

test("every skins overview section is reachable from its outline, in page order", () => {
  const html = renderToStaticMarkup(<SkinsOverviewPage skins={data.skinPages} />);
  const sectionIds = [...html.matchAll(/<section id="([^"]+)"/g)].map(([, id]) => `#${id}`);

  expect(pageOutline(skinsOverviewId, data).links.map((link) => link.href)).toEqual(sectionIds);
});

test("hook and util outlines match the headed sections of the page", () => {
  const pages = [
    ...data.hooks.map((hook) => ({ id: hook.id, html: renderToStaticMarkup(<HookPage hook={hook} />) })),
    ...data.utils.map((util) => ({
      id: util.id,
      html: renderToStaticMarkup(
        <PagePreviewsProvider previews={{ initial: {}, onDemand: utilPagePreviews(util.id).initial }}>
          <UtilPage util={util} />
        </PagePreviewsProvider>,
      ),
    })),
  ];

  for (const { id, html } of pages) {
    const sections = [...html.matchAll(/<section id="([^"]+)".*?<h2[^>]*>([^<]*)</gs)].map(([, anchor, label]) => ({
      href: `#${anchor}`,
      label,
    }));
    expect(pageOutline(id, data).links).toEqual(sections);
  }
});

test("a component outline lists its knobs table only when the component has knobs", () => {
  for (const component of data.components) {
    const hrefs = pageOutline(component.id, data).links.map((link) => link.href);
    expect(hrefs.includes("#knobs")).toBe(component.registry.knobs.length > 0);
  }
});

test("component and kit outlines name the one merged dependencies section those pages render", () => {
  const items = [...data.components, ...data.kits];

  for (const item of items) expect(pageOutline(item.id, data).links.map((link) => link.href)).not.toContain("#library-dependencies");
  for (const component of data.components.filter((item) => item.registry.registryDependencies.length > 0)) {
    expect(pageOutline(component.id, data).links.map((link) => link.href)).toContain("#dependencies");
  }
});

test("a guide with questions links to them from its outline", () => {
  const guides = data.guides.filter((guide) => guide.faqs && guide.faqs.length > 0);

  expect(guides.length).toBeGreaterThan(0);
  for (const guide of guides) expect(pageOutline(guide.id, data).links.at(-1)?.href).toBe("#faq");
});
