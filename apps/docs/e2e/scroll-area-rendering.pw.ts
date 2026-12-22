import { expect, type Locator, type Page, test } from "@playwright/test";
import { THEME_EDITOR_STORAGE_KEY } from "@/components/theme";
import { SKIN_META_BY_ID } from "@/components/theme-drawer/presets";
import type { SkinId } from "@/components/theme-drawer/types";
import { meanScreenshotDifference, scrollAreaAround, waitForReactHydration } from "./browser-test-helpers";

async function visitWithSkin(page: Page, url: string, skin: SkinId) {
  await page.goto(url);
  await expect(page.getByRole("combobox", { name: "Skin", exact: true })).toHaveText(SKIN_META_BY_ID[skin].label);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

async function inspectScrollEdge(page: Page, screenshot: Buffer) {
  return page.evaluate(async (encodedScreenshot) => {
    const image = new Image();
    image.src = `data:image/png;base64,${encodedScreenshot}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = 48;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas pixel inspection is unavailable");
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 24, image.width, 24).data;
    let coloredPixels = 0;
    let detailedPixels = 0;
    let brightness = 0;
    for (let index = 0; index < pixels.length; index += 4) {
      const red = pixels[index];
      const green = pixels[index + 1];
      const blue = pixels[index + 2];
      brightness += (red + green + blue) / 3;
      if (Math.max(red, green, blue) - Math.min(red, green, blue) > 80) coloredPixels += 1;
      if ((index / 4 + 1) % image.width === 0) continue;
      const difference = Math.max(...[0, 1, 2].map((channel) => Math.abs(pixels[index + channel] - pixels[index + 4 + channel])));
      if (difference > 10) detailedPixels += 1;
    }
    return { coloredPixels, detailedPixels, meanBrightness: brightness / (pixels.length / 4) };
  }, screenshot.toString("base64"));
}

async function expectUnchangedBackdropAtZeroBlur(page: Page, viewport: Locator) {
  const scrollArea = scrollAreaAround(viewport);
  const overlays = scrollArea.locator(':scope > [data-control-family="progressive-blur"]');
  await expect(overlays).not.toHaveCount(0);
  await overlays.evaluateAll((elements) => {
    for (const element of elements) {
      if (element instanceof HTMLElement) element.style.setProperty("--cui-progressive-blur-backdrop-blur", "0px");
    }
  });
  await viewport.evaluate((element) => {
    element.scrollTop = 600;
  });
  await expect(scrollArea).toHaveAttribute("data-overflow-y-start", "");
  await expect(viewport).not.toHaveCSS("mask-image", "none");
  await expect(scrollArea.locator('[data-control-family="progressive-blur"][data-side="top"] [data-slot="layer"]').last()).toHaveCSS(
    "opacity",
    "1",
  );
  const withBlur = await scrollArea.screenshot({ animations: "disabled" });
  await overlays.evaluateAll((elements) => {
    for (const element of elements) {
      if (element instanceof HTMLElement) element.style.display = "none";
    }
  });
  const withoutBlur = await scrollArea.screenshot({ animations: "disabled" });
  expect(await meanScreenshotDifference(page, [withBlur, withoutBlur])).toBeLessThan(0.05);
}

for (const skinId of ["refined", "modern-apple"] as const) {
  test.describe(skinId, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript(({ storageKey, skin }) => localStorage.setItem(storageKey, JSON.stringify({ skin })), {
        storageKey: THEME_EDITOR_STORAGE_KEY,
        skin: skinId,
      });
    });

    test("search results retain text beneath the blur in both modes", async ({ page }) => {
      await visitWithSkin(page, "/components/phone-input", skinId);
      const searchTrigger = page.getByRole("button", { name: "Search documentation", exact: true });
      await waitForReactHydration(searchTrigger);
      await searchTrigger.click();
      const dialog = page.getByRole("dialog");
      const search = dialog.getByRole("combobox", { name: "Search documentation", exact: true });
      await expect(search).toBeFocused();
      const list = dialog.locator('[data-control-ui="command"][data-slot="list"]');
      await expect(list).toBeVisible();
      const viewport = dialog.locator("[data-scroll-area-viewport]");
      await viewport.evaluate((element) => {
        const result = element.querySelectorAll("[cmdk-item]")[30];
        element.scrollTop += result.getBoundingClientRect().top - element.getBoundingClientRect().top - 28;
      });
      await expect(scrollAreaAround(viewport)).toHaveAttribute("data-overflow-y-start", "");
      for (const dark of [false, true]) {
        await page.evaluate((isDark) => document.documentElement.classList.toggle("dark", isDark), dark);
        if (skinId === "modern-apple")
          await expect(dialog.locator('[data-side="top"] [data-slot="layer"]').last()).toHaveCSS("opacity", "1");
        expect((await inspectScrollEdge(page, await scrollAreaAround(viewport).screenshot())).detailedPixels).toBeGreaterThan(100);
      }
      await expect(search).toBeFocused();
    });

    if (skinId !== "modern-apple") return;

    test("sidebar blur preserves the underlying surface", async ({ page }) => {
      await visitWithSkin(page, "/components/scroll-area", skinId);
      await waitForReactHydration(page.getByLabel("Horizontal roadmap", { exact: true }).getByRole("button").first());
      const viewport = page.locator("[data-docs-sidebar-navigation] [data-scroll-area-viewport]");
      await expectUnchangedBackdropAtZeroBlur(page, viewport);
    });

    test("code block blur preserves syntax and brightness at the clipped edge", async ({ page }) => {
      await visitWithSkin(page, "/components/scroll-area", skinId);
      await waitForReactHydration(page.getByLabel("Horizontal roadmap", { exact: true }).getByRole("button").first());
      const viewport = page
        .getByRole("tabpanel", { name: "scroll-area.tsx", exact: true })
        .locator('[data-control-family="code"][data-slot="content"][data-scroll-area-viewport]');
      const scrollArea = scrollAreaAround(viewport);
      await scrollArea.scrollIntoViewIfNeeded();
      await viewport.evaluate((element) => {
        element.scrollTop = 580;
      });
      await expect(scrollArea).toHaveAttribute("data-overflow-y-start", "");
      await expect(scrollArea.locator('[data-control-family="progressive-blur"][data-side="top"] [data-slot="layer"]').last()).toHaveCSS(
        "opacity",
        "1",
      );
      await expect.poll(async () => (await inspectScrollEdge(page, await scrollArea.screenshot())).coloredPixels).toBeGreaterThan(10);
      const blurred = await inspectScrollEdge(page, await scrollArea.screenshot());
      await scrollArea.locator(':scope > [data-control-family="progressive-blur"]').evaluateAll((elements) => {
        for (const element of elements) {
          if (element instanceof HTMLElement) element.style.display = "none";
        }
      });
      const sharp = await inspectScrollEdge(page, await scrollArea.screenshot());
      expect(Math.abs(blurred.meanBrightness - sharp.meanBrightness)).toBeLessThan(8);
    });

    test("country list blur preserves the masked countries", async ({ page }) => {
      await visitWithSkin(page, "/components/phone-input", skinId);
      const countryTrigger = page.getByRole("button", { name: "Phone number country: France (+33)", exact: true }).first();
      await waitForReactHydration(countryTrigger);
      await countryTrigger.click();
      const popup = page.locator('[data-popup-kind="popover"][data-popup-part="surface"]');
      const viewport = popup.locator("[data-scroll-area-viewport]");
      const scrollArea = scrollAreaAround(viewport);
      await viewport.evaluate((element) => {
        element.scrollTop = 600;
      });
      await expect(scrollArea).toHaveAttribute("data-overflow-y-start", "");
      await expect(scrollArea.locator('[data-control-family="progressive-blur"][data-side="top"] [data-slot="layer"]').last()).toHaveCSS(
        "opacity",
        "1",
      );
      expect((await inspectScrollEdge(page, await scrollArea.screenshot())).coloredPixels).toBeGreaterThan(10);
      await expectUnchangedBackdropAtZeroBlur(page, viewport);
    });
  });
}

for (const skinId of ["refined", "modern-apple", "linear"] as const) {
  test(`${skinId} country picker preserves its surface in both modes`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1100 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(({ editorKey, skin }) => localStorage.setItem(editorKey, JSON.stringify({ skin })), {
      editorKey: THEME_EDITOR_STORAGE_KEY,
      skin: skinId,
    });
    await visitWithSkin(page, "/components/phone-input", skinId);
    const trigger = page.getByRole("button", { name: "Phone number country: France (+33)", exact: true }).first();
    await waitForReactHydration(trigger);
    await trigger.click();
    const popup = page.locator('[data-popup-kind="popover"][data-popup-part="surface"]');
    const command = popup.locator('[data-popup-kind="command"][data-slot="root"]');
    const input = popup.getByRole("combobox");
    await input.focus();
    await expect(input).toBeFocused();

    for (const dark of [false, true]) {
      await page.evaluate((isDark) => document.documentElement.classList.toggle("dark", isDark), dark);
      const surface = await popup.screenshot();
      await command.evaluate((element) => {
        element.style.background = "transparent";
        element.style.boxShadow = "none";
        element.style.backdropFilter = "none";
      });
      const parentSurface = await popup.screenshot();
      expect(await meanScreenshotDifference(page, [surface, parentSurface])).toBeLessThan(0.05);
      await command.evaluate((element) => {
        for (const property of ["background", "box-shadow", "backdrop-filter"]) element.style.removeProperty(property);
      });
    }

    await input.fill("Germany");
    await expect(popup.getByRole("option", { name: /Germany/ })).toBeVisible();
    await input.press("Enter");
    await expect(popup).toBeHidden();
    await expect(page.getByRole("button", { name: "Phone number country: Germany (+49)", exact: true }).first()).toBeVisible();
  });
}
