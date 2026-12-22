import { expect, type Locator, type Page, test } from "@playwright/test";
import { THEME_EDITOR_STORAGE_KEY } from "@/components/theme";
import { dropCornerShape, scrollAreaAround, shapesCorners, waitForReactHydration } from "./browser-test-helpers";

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript((key) => localStorage.setItem(key, JSON.stringify({ skin: "modern-apple" })), THEME_EDITOR_STORAGE_KEY);
});

const RESHAPED_CORNERS = [
  ["superellipse(1.25)", "superellipse(1.25)"],
  ["squircle", "superellipse(2)"],
  ["scoop", "superellipse(-1)"],
] as const;

async function openAttachments(page: Page) {
  await page.goto("/kits/chat-composer-attachment");
  const shell = page.locator('#preview [data-control-family="chat-composer"][data-slot="shell"]');
  const viewport = shell.locator("[data-scroll-area-viewport]");
  const scrollArea = scrollAreaAround(viewport);
  const endBlur = scrollArea.locator('[data-control-family="progressive-blur"][data-side="inline-end"]');
  await waitForReactHydration(shell.getByRole("button").first());
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect(scrollArea).toHaveAttribute("data-overflow-x-end", "");
  await expect(viewport).not.toHaveCSS("mask-image", "none");
  return { shell, viewport, scrollArea, endBlur };
}

async function openCountryList(page: Page) {
  await page.goto("/components/phone-input");
  await page.addStyleTag({ content: '[data-skin="modern-apple"][data-skin][data-skin] { --corner-shape: superellipse(1.25); }' });
  const countryTrigger = page.getByRole("button", { name: "Phone number country: France (+33)", exact: true }).first();
  await waitForReactHydration(countryTrigger);
  await countryTrigger.click();
  const popup = page.locator('[data-popup-kind="popover"][data-popup-part="surface"]');
  await expect(popup.locator("[data-scroll-area-viewport]")).not.toHaveCSS("mask-image", "none");
  return { popup, bottomBlur: popup.locator('[data-control-family="progressive-blur"][data-side="bottom"]') };
}

/** A blur cannot follow a reshaped corner, so it gives way there. Without `corner-shape` corners stay round and it never has to. */
function expectBlur(blur: Locator, corners: "reshaped" | "round") {
  return expect(blur).toHaveCSS("display", corners === "reshaped" ? "none" : "block");
}

test("attachment corners take priority over blur and retain the edge fade", async ({ page }) => {
  const { shell, viewport, scrollArea, endBlur } = await openAttachments(page);
  const engineShapesCorners = await shapesCorners(page);

  for (const [cornerShape, computedCornerShape] of RESHAPED_CORNERS) {
    await shell.evaluate((element, shape) => element.style.setProperty("--corner-shape", shape), cornerShape);
    for (const shaped of engineShapesCorners ? [shell, scrollArea] : [])
      await expect(shaped).toHaveCSS("corner-shape", computedCornerShape);
    await expectBlur(endBlur, engineShapesCorners ? "reshaped" : "round");
  }

  await viewport.evaluate((element) => {
    element.scrollLeft = 100;
  });
  await expect(scrollArea).toHaveAttribute("data-overflow-x-start", "");
  await shell.evaluate((element) => element.style.setProperty("--corner-shape", "round"));
  await expectBlur(endBlur, "round");
  await expect(endBlur.locator('[data-slot="layer"]').last()).toHaveCSS("opacity", "1");
  expect(await viewport.evaluate((element) => element.scrollLeft)).toBe(100);
});

test("code blocks and popup lists preserve the skin corners", async ({ page }) => {
  const { popup, bottomBlur } = await openCountryList(page);
  const engineShapesCorners = await shapesCorners(page);
  const code = page.locator('[data-control-family="code"][data-slot="root"]:has([data-scroll-area-viewport])').first();
  const list = popup.locator('[data-popup-kind="command"][data-slot="root"]');
  for (const shaped of engineShapesCorners ? [code, popup, list] : []) await expect(shaped).toHaveCSS("corner-shape", "superellipse(1.25)");
  await expectBlur(bottomBlur, engineShapesCorners ? "reshaped" : "round");
});

test("a skin that reshapes corners keeps every blur without corner-shape", async ({ page }) => {
  await dropCornerShape(page);
  const { shell, endBlur } = await openAttachments(page);
  for (const [cornerShape] of RESHAPED_CORNERS) {
    await shell.evaluate((element, shape) => element.style.setProperty("--corner-shape", shape), cornerShape);
    await expectBlur(endBlur, "round");
  }
  await expectBlur((await openCountryList(page)).bottomBlur, "round");
});
