import { expect, type Page } from "@playwright/test";
import { skinMetas } from "../app/(features)/catalog/skins";

export const SKINS = skinMetas.map((skin) => skin.id);
export const MODES = ["light", "dark"] as const;
export type Mode = (typeof MODES)[number];

/**
 * A skin change reflows the gallery, so cards entering the viewport margin mount and fetch their preview, and
 * colors run a transition from the previous paint. Measuring waits for the observers to fire, every mounted
 * preview to arrive, and each transition to jump to its end.
 */
export async function settle(page: Page) {
  await page.evaluate(() => {
    const { promise, resolve } = Promise.withResolvers<void>();
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve)));
    return promise;
  });
  await expect(page.locator('[data-gallery-preview-state="mounted"] [data-preview-loading]')).toHaveCount(0, { timeout: 60_000 });
  await page.evaluate(() => {
    for (const animation of document.getAnimations()) {
      if (animation instanceof CSSTransition) animation.finish();
    }
  });
}

/** The docs re-apply their own skin whenever the mode class changes, so the mode moves first and the skin is asserted after. */
export async function applyTheme(page: Page, skin: string, mode: Mode) {
  await page.evaluate((dark) => document.documentElement.classList.toggle("dark", dark), mode === "dark");
  await page.evaluate((activeSkin) => {
    for (const scope of document.querySelectorAll("[data-skin]")) scope.setAttribute("data-skin", activeSkin);
  }, skin);
  await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute("data-skin")), { timeout: 2_000 }).toBe(skin);
  await settle(page);
}
