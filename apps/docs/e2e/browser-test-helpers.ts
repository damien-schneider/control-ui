import { expect, type Locator, type Page } from "@playwright/test";
import { PAGE_LAYOUT_SKINS, THEME_EDITOR_STORAGE_KEY } from "../components/theme";
import { contrastRatio } from "../src/registry/sources/control-ui/scripts/contrast-eval.mjs";

/** Recipes remove a shadow with `0 0 transparent` layers, which a registered shadow knob can still interpolate. */
export const unpaintedShadow = /^(?:none|(?:rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(?:, )?)+)$/;

export async function waitForReactHydration(locator: Locator) {
  await expect.poll(() => locator.evaluate((element) => Object.keys(element).some((key) => key.startsWith("__reactProps$")))).toBe(true);
}

/**
 * The docs' theme editor rewrites the theme tokens on the page root when it mounts, and saves the full theme just before.
 * A token that a test sets on the root stays from then on.
 */
export async function waitForThemeEditor(page: Page) {
  await expect
    .poll(() => page.evaluate((key) => localStorage.getItem(key)?.includes('"overrides"') ?? false, THEME_EDITOR_STORAGE_KEY))
    .toBe(true);
}

/** Focus as WebKit handles it after a click: what a script focuses shows no ring, unless the script asks for one. */
export async function hideUnaskedFocusRings(page: Page) {
  await page.addInitScript(() => {
    const focus = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function (options) {
      focus.call(this, { focusVisible: false, ...options });
    };
  });
}

/** Compares every line break, which `toHaveText` collapses into spaces. */
export async function expectMarkdown(page: Page, markdown: string) {
  await expect(page.getByLabel("Markdown value")).toHaveJSProperty("textContent", markdown);
}

/** Ends a drag the way a browser does when it takes the pointer away. Browsers number the mouse differently, so this looks up the captured one. */
export function interruptCapturedPointer(element: Locator, type: "pointercancel" | "lostpointercapture") {
  return element.evaluate((node, eventType) => {
    const pointerId = Array.from({ length: 10 }, (_, id) => id).find((id) => node.hasPointerCapture(id));
    if (pointerId === undefined) throw new Error("The element must have captured a pointer");
    node.dispatchEvent(new PointerEvent(eventType, { pointerId, bubbles: true }));
  }, type);
}

/** Ends a drag on a busy page: the last moves and the release all reach the captured pointer's element before React renders. */
export function releaseBeforeRender(element: Locator, path: { x: number; y: number }[]) {
  return element.evaluate((node, points) => {
    const pointerId = Array.from({ length: 10 }, (_, id) => id).find((id) => node.hasPointerCapture(id));
    if (pointerId === undefined) throw new Error("The element must have captured a pointer");
    const send = (type: string, { x, y }: { x: number; y: number }) =>
      node.dispatchEvent(new PointerEvent(type, { pointerId, clientX: x, clientY: y, isPrimary: true, bubbles: true }));
    for (const point of points) send("pointermove", point);
    const last = points.at(-1);
    if (last) send("pointerup", last);
  }, path);
}

/** The scroll area a viewport belongs to, whatever stands between the two. */
export function scrollAreaAround(viewport: Locator) {
  return viewport.locator('xpath=ancestor::*[@data-control-family="scroll-area"][@data-slot="root"][1]');
}

export async function pinSkin(page: Page, skin: string) {
  await page.addInitScript(({ key, state }) => localStorage.setItem(key, state), {
    key: THEME_EDITOR_STORAGE_KEY,
    state: JSON.stringify({ skin }),
  });
}

/** Whether the engine draws `corner-shape`. Firefox and Safari do not: every corner stays round there. */
export function shapesCorners(page: Page) {
  return page.evaluate(() => CSS.supports("corner-shape", "squircle"));
}

/** Renames `corner-shape` in every stylesheet, so an engine that has it takes the fallback of one that does not. */
export async function dropCornerShape(page: Page) {
  await page.route("**/*.css*", async (route) => {
    const response = await route.fetch();
    const css = await response.text();
    await route.fulfill({ response, body: css.replaceAll(/(?<!-)corner-shape(?=\s*:)/g, "corner-shape-unsupported") });
  });
}

export function paintedEdge(field: Locator) {
  return field.evaluate((element) => {
    const style = getComputedStyle(element);
    return `${style.borderColor} ${style.boxShadow}`;
  });
}

/** Text entry draws no focus outline: the caret marks focus and the field's edge tints away from its resting paint. */
export async function expectTextFocusEdge(field: Locator, restingEdge: string) {
  await expect(field).toHaveCSS("outline-style", "none");
  await expect.poll(() => paintedEdge(field)).not.toBe(restingEdge);
}

/** A point on `part` whose topmost element is `part` itself, never one of its child controls. */
export async function blankPoint(part: Locator) {
  const point = await part.evaluate((element) => {
    const box = element.getBoundingClientRect();
    const y = box.top + box.height / 2;
    for (let x = box.left + 2; x < box.right - 2; x += 4) {
      if (document.elementFromPoint(x, y) === element) return { x, y };
    }
    return null;
  });
  if (!point) throw new Error("No blank point to press");
  return point;
}

export function cursorAt(page: Page, point: { x: number; y: number }) {
  return page.evaluate(({ x, y }) => {
    const element = document.elementFromPoint(x, y);
    return element ? getComputedStyle(element).cursor : null;
  }, point);
}

export async function waitForSkinLayout(page: Page, skin: string) {
  await expect(page.locator("html")).toHaveAttribute("data-skin", skin);
  await expect(page.locator('[data-control-ui="page-layout"][data-slot="root"]').first()).toHaveAttribute(
    "data-scroll",
    PAGE_LAYOUT_SKINS.includes(skin) ? "page" : "inset",
  );
  await expect.poll(() => page.evaluate(sidebarMatchesViewport)).toBe(true);
}

function sidebarMatchesViewport() {
  const sidebarBreakpoint = getComputedStyle(document.documentElement).getPropertyValue("--breakpoint-lg").trim();
  const sidebarIsMobile = matchMedia(`(width < ${sidebarBreakpoint})`).matches;
  const desktopSidebar = document.querySelector('[data-docs-shell] [data-control-ui="sidebar"][data-slot="root"]:not([data-mobile])');
  return !(sidebarIsMobile && desktopSidebar);
}

type ScreenshotRegion = { x: number; y: number; width: number; height: number };

export async function meanScreenshotDifference(page: Page, screenshots: [Buffer, Buffer], region?: ScreenshotRegion): Promise<number> {
  return (await screenshotDifference(page, screenshots, region)).mean;
}

export async function screenshotDifference(
  page: Page,
  screenshots: [Buffer, Buffer],
  screenshotRegion?: ScreenshotRegion,
): Promise<{ mean: number; largest: number }> {
  return page.evaluate(
    async ({ encodedScreenshots, region }) => {
      const pixels = await Promise.all(
        encodedScreenshots.map(async (screenshot) => {
          const image = new Image();
          image.src = `data:image/png;base64,${screenshot}`;
          await image.decode();
          const canvas = document.createElement("canvas");
          canvas.width = image.width;
          canvas.height = image.height;
          const context = canvas.getContext("2d");
          if (!context) throw new Error("Canvas pixel inspection is unavailable");
          context.drawImage(image, 0, 0);
          return context.getImageData(region?.x ?? 0, region?.y ?? 0, region?.width ?? image.width, region?.height ?? image.height).data;
        }),
      );
      let total = 0;
      let largest = 0;
      for (let index = 0; index < pixels[0].length; index += 1) {
        const difference = Math.abs(pixels[0][index] - pixels[1][index]);
        total += difference;
        largest = Math.max(largest, difference);
      }
      return { mean: total / pixels[0].length, largest };
    },
    { encodedScreenshots: screenshots.map((screenshot) => screenshot.toString("base64")), region: screenshotRegion },
  );
}

/** The contrast of one element's text or icon colour against another's fill. Both must be opaque. */
export async function renderedContrast(page: Page, foregroundSelector: string, backgroundSelector: string) {
  const colors = await page.evaluate(
    ({ foreground, background }) => {
      const foregroundElement = document.querySelector(foreground);
      const backgroundElement = document.querySelector(background);
      if (!foregroundElement || !backgroundElement) throw new Error("Contrast surface is missing");
      const context = document.createElement("canvas").getContext("2d");
      if (!context) throw new Error("Canvas color conversion is unavailable");
      const resolveCanvasColor = (color: string) => {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        const pixel = context.getImageData(0, 0, 1, 1).data;
        return { r: pixel[0], g: pixel[1], b: pixel[2], a: pixel[3] / 255 };
      };
      return {
        text: resolveCanvasColor(getComputedStyle(foregroundElement).color),
        surface: resolveCanvasColor(getComputedStyle(backgroundElement).backgroundColor),
      };
    },
    { foreground: foregroundSelector, background: backgroundSelector },
  );
  expect(colors.text.a).toBe(1);
  expect(colors.surface.a).toBe(1);
  return contrastRatio(colors.text, colors.surface);
}

/** Waits for motion that ends by itself: loops never do, and a scroll-driven animation stays running for as long as its scroller lives. */
export async function settleAnimations(page: Page) {
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every((animation) => animation.playState !== "running" || !Number.isFinite(animation.effect?.getComputedTiming().endTime)),
  );
}
