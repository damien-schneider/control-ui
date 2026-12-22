import { expect, type Page, test } from "@playwright/test";
import { pinSkin, waitForReactHydration } from "./browser-test-helpers";
import { openSurface, portalledSurfaces } from "./portalled-surfaces";

/** The parts of each component that show text an app does not control, such as a file path, a link, or an identifier. */
const textParts = {
  "/components/accordion": ["accordion/trigger"],
  "/components/breadcrumb": ["breadcrumb/link", "breadcrumb/page"],
  "/components/card": ["card/title", "card/description"],
  "/components/chart": ["chart/legend-item"],
  "/components/checkbox-group": ["checkbox-group/item"],
  "/components/collapsible": ["collapsible/trigger"],
  "/components/dropzone": ["dropzone/feedback-message", "card/description"],
  "/components/field": ["field/label", "field/description"],
  "/components/input-group": ["field/label", "field/description"],
  "/components/item": ["item/title", "item/description"],
  "/components/markdown": ["markdown/paragraph", "markdown/h2", "markdown/list-item"],
  "/components/number-field": ["label/root"],
  "/components/progress": ["range/label"],
  "/components/radio-group": ["choice/label"],
  "/components/stepper": ["stepper/title", "stepper/description"],
  "/kits/chat-message": ["chat-message/header"],
  "/kits/markdown-block": ["markdown-block/title", "markdown/paragraph"],
  "/kits/tool-approval": ["tool-approval/title", "tool-approval/description", "tool-approval/field-label"],
  "/kits/user-ask": ["user-ask/title", "user-ask/option-label", "user-ask/option-description"],
} as const satisfies Record<string, readonly `${string}/${string}`[]>;

/** Gives each part one long unbreakable word, in a component held at its own width, and names the parts whose text leaves it. */
function partsThatOverflow(page: Page, parts: readonly string[]) {
  return page.evaluate((wanted) => {
    const word = "Pneumonoultramicroscopicsilicovolcanoconiosis".repeat(4);
    const visible = (element: Element) => element.checkVisibility({ checkOpacity: true, visibilityProperty: true });
    const componentAround = (part: Element, frame: Element) => {
      let outermost: HTMLElement | undefined;
      for (let element: Element | null = part; element && element !== frame; element = element.parentElement) {
        const family = element instanceof HTMLElement ? element.dataset.controlFamily : undefined;
        if (element instanceof HTMLElement && family && family !== "typography") outermost = element;
      }
      return outermost;
    };
    const firstText = (part: Element) => {
      const texts = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) {
        const text = texts.currentNode;
        if (text instanceof Text && text.data.trim().length > 1 && text.parentElement && visible(text.parentElement)) return text;
      }
    };
    const visibleRight = (range: Range, text: Text, component: Element) => {
      let { right } = range.getBoundingClientRect();
      for (let element = text.parentElement; element && element !== component; element = element.parentElement) {
        if (getComputedStyle(element).overflowX !== "visible") right = Math.min(right, element.getBoundingClientRect().right);
      }
      return right;
    };
    return wanted.flatMap((name) => {
      const [family, slot] = name.split("/");
      const frames = [...document.querySelectorAll('[role="tabpanel"]')];
      const measured = frames.flatMap((frame) =>
        [...frame.querySelectorAll(`[data-control-family="${family}"][data-slot="${slot}"]`)].flatMap((part) => {
          const component = componentAround(part, frame);
          const text = firstText(part);
          if (!component || !text) return [];
          const width = component.getBoundingClientRect().width;
          const { cssText } = component.style;
          component.style.cssText = `${cssText}; width: ${width}px !important; min-width: 0 !important; max-width: none !important; flex: none !important`;
          const original = text.data;
          text.data = word;
          const range = document.createRange();
          range.selectNode(text);
          const over = visibleRight(range, text, component) - component.getBoundingClientRect().right;
          text.data = original;
          component.style.cssText = cssText;
          return [Math.round(over)];
        }),
      );
      if (measured.length === 0) return [`${name} is not on the page`];
      const worst = Math.max(...measured);
      return worst > 1 ? [`${name} by ${worst}px`] : [];
    });
  }, parts);
}

for (const [url, parts] of Object.entries(textParts)) {
  test(`${url} keeps a word too long for its line inside the component`, async ({ page }) => {
    await pinSkin(page, "refined");
    await page.goto(url);
    await expect(page.locator("[data-preview-loading]")).toHaveCount(0);
    await expect.poll(() => partsThatOverflow(page, parts)).toEqual([]);
  });
}

test("a citation shortens a long hostname inside its popup", async ({ page }) => {
  await pinSkin(page, "refined");
  await page.goto("/kits/inline-citation");
  await waitForReactHydration(page.getByRole("tab", { name: "Preview" }).first());
  const [target] = portalledSurfaces.filter(({ route }) => route === "/kits/inline-citation");
  if (!target) throw new Error("No surface is listed for /kits/inline-citation");
  const popup = await openSurface(page, target);
  const hostname = popup.locator('[data-slot="source-hostname"]').first();
  await hostname.evaluate((element) => {
    element.textContent = `${"documentation".repeat(8)}.example`;
  });
  const [popupBox, hostnameBox] = await Promise.all([popup.boundingBox(), hostname.boundingBox()]);
  if (!popupBox || !hostnameBox) throw new Error("The citation is not drawn");
  expect(hostnameBox.x + hostnameBox.width).toBeLessThan(popupBox.x + popupBox.width);
});

test("a card shortens a truncated line in its header", async ({ page }) => {
  await pinSkin(page, "refined");
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/skills/ux-say-it-once");
  const card = page.locator("#source").locator('[data-control-family="card"][data-slot="root"]');
  const path = card.locator("code");
  const edges = await Promise.all([card, path].map((part) => part.evaluate((element) => element.getBoundingClientRect().right)));
  expect(edges[1]).toBeLessThan(edges[0]);
  expect(await path.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
});

const SHARDS = 6;
for (let shard = 0; shard < SHARDS; shard++) {
  test(`no page loses content past the edge of a 360px phone, part ${shard + 1} of ${SHARDS}`, async ({ page, request }) => {
    test.setTimeout(240_000);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, location]) => new URL(location ?? "").pathname);
    expect(paths.length).toBeGreaterThan(150);
    await page.setViewportSize({ width: 360, height: 900 });
    const cut: string[] = [];
    for (const path of paths.filter((_path, index) => index % SHARDS === shard)) {
      await page.goto(path);
      const hidden = await page.locator("main").evaluate((main) => {
        const [first] = main.querySelectorAll("[data-scroll-area-viewport]");
        const cutsOff = first && getComputedStyle(first).overflowX === "hidden" ? [first] : [];
        return Math.max(...[document.documentElement, main, ...cutsOff].map((held) => held.scrollWidth - held.clientWidth));
      });
      if (hidden > 1) cut.push(`${path} by ${hidden}px`);
    }
    expect(cut).toEqual([]);
  });
}
