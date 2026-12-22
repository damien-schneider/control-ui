import { chromium, expect, test, webkit } from "@playwright/test";
import { pinSkin } from "./browser-test-helpers";
import { serveFixture } from "./fixtures/serve-fixture";

test("a page-wide skin keeps reduced motion and its scheme until the last provider unmounts", async ({ page }) => {
  await serveFixture(page, "skin-runtime", { skin: "acme" });
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-motion", "reduced");

  await page.getByRole("button", { name: "Page provider" }).click();
  await expect(html).toHaveAttribute("data-motion", "reduced");
  await html.evaluate((element) => element.classList.add("dark"));
  await expect(html).not.toHaveClass(/\bdark\b/);

  await page.getByRole("button", { name: "Panel provider" }).click();
  await expect(html).not.toHaveAttribute("data-motion");
  await expect(html).toHaveClass(/\bdark\b/);
});

test("a skin stamped on the page after mount still applies its motion and scheme", async ({ page }) => {
  await serveFixture(page, "skin-runtime");
  const html = page.locator("html");
  await expect(page.getByRole("button", { name: "Page provider" })).toBeVisible();
  await html.evaluate((element) => {
    element.classList.add("dark");
    element.dataset.skin = "acme";
  });
  await expect(html).toHaveAttribute("data-motion", "reduced");
  await expect(html).not.toHaveClass(/\bdark\b/);

  await html.evaluate((element) => {
    element.dataset.skin = "other";
  });
  await expect(html).not.toHaveAttribute("data-motion");
  await expect(html).toHaveClass(/\bdark\b/);
});

test("liquid metal reaches every control the skin styles and leaves its chrome to skin.css", async ({ page }) => {
  await serveFixture(page, "skin-runtime", { skin: "liquid-metal", search: "?kind=metal" });
  const metal = page.getByRole("button", { name: "Metal" });
  await expect(metal).toHaveAttribute("data-liquid-metal", "active");
  await expect(page.getByRole("button", { name: "Nested skin" })).not.toHaveAttribute("data-liquid-metal");
  await expect(page.getByRole("button", { name: "Link" })).not.toHaveAttribute("data-liquid-metal");

  const chrome = metal.locator("[data-extension-node]");
  await expect(chrome).toHaveCount(2);
  await expect(chrome.first()).toHaveCSS("position", "absolute");
  await expect(chrome.last()).toHaveCSS("position", "absolute");
  expect(await chrome.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("style")))).toEqual([null, null]);

  await expect(metal).toHaveAttribute("data-liquid-metal-ready", "true");
  await page.addStyleTag({
    content: `
      * { transition: none !important; }
      [data-extension-node="liquid-metal-canvas"] { visibility: hidden; }
      [data-extension-node="liquid-metal-inner"] { background: white !important; }
    `,
  });
  const box = await metal.boundingBox();
  if (!box) throw new Error("the metal button is not rendered");
  const clip = { x: box.x + 16, y: box.y + 10, width: box.width - 32, height: box.height - 20 };
  const labelled = await page.screenshot({ clip });
  await page.addStyleTag({ content: "[data-liquid-metal] { color: transparent !important; text-shadow: none !important; }" });
  expect(labelled.equals(await page.screenshot({ clip })), "the fill covers the label").toBe(false);
});

for (const engine of [chromium, webkit]) {
  test(`liquid metal shines and flows in ${engine.name()}`, async () => {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ reducedMotion: "no-preference" });
      await serveFixture(page, "skin-runtime", { skin: "liquid-metal", search: "?kind=metal" });
      const metal = page.getByRole("button", { name: "Metal" });
      await expect(metal).toHaveAttribute("data-liquid-metal-ready", "true");
      const rim = () =>
        metal.locator("canvas").evaluate((canvas) => {
          const context = canvas instanceof HTMLCanvasElement ? canvas.getContext("2d") : null;
          if (!context) throw new Error("the control has no metal rim");
          const { data } = context.getImageData(0, 0, context.canvas.width, context.canvas.height);
          const reds = data.filter((_channel, index) => index % 4 === 0 && data[index + 3] === 255);
          return { brightest: Math.max(...reds), pattern: reds.join() };
        });
      await expect.poll(async () => (await rim()).brightest, "the rim has no highlight").toBeGreaterThan(200);
      const { pattern } = await rim();
      await expect.poll(async () => (await rim()).pattern, "the metal stands still").not.toBe(pattern);
    } finally {
      await browser.close();
    }
  });
}

test("liquid metal draws on a page canvas where WebGL2 stops there", async ({ page }) => {
  await page.addInitScript(() => {
    OffscreenCanvas.prototype.getContext = () => null;
  });
  await serveFixture(page, "skin-runtime", { skin: "liquid-metal", search: "?kind=metal" });
  await expect(page.getByRole("button", { name: "Metal" })).toHaveAttribute("data-liquid-metal-ready", "true");
  expect(await page.evaluate(() => typeof OffscreenCanvas)).toBe("function");
});

test("liquid metal keeps the recipe look, without an error, where there is no WebGL2", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    OffscreenCanvas.prototype.getContext = () => null;
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await serveFixture(page, "skin-runtime", { skin: "liquid-metal", search: "?kind=metal" });
  await expect(page.getByRole("button", { name: "Metal" })).toBeVisible();
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await expect(page.locator("[data-liquid-metal]")).toHaveCount(0);
  await expect(page.locator("[data-extension-node]")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("liquid metal carves each corner of a joined control to that corner's own radius", async ({ page }) => {
  await pinSkin(page, "liquid-metal");
  await page.goto("/components/button-group");
  const left = page.getByRole("button", { name: "Left", exact: true });
  await expect(left).toHaveAttribute("data-liquid-metal-ready", "true");

  const paintsCorner = (name: string) =>
    page.getByRole("button", { name, exact: true }).evaluate((button) => {
      const canvas = button.querySelector("canvas");
      const pixels = canvas?.getContext("2d");
      if (!canvas || !pixels) throw new Error("the control has no metal rim");
      const alphaAt = (x: number, y: number) => pixels.getImageData(x, y, 1, 1).data[3] ?? 0;
      return { left: alphaAt(0, 0) > 0, right: alphaAt(canvas.width - 1, 0) > 0 };
    });
  await expect.poll(() => paintsCorner("Left")).toEqual({ left: false, right: true });
  await expect.poll(() => paintsCorner("Center")).toEqual({ left: true, right: true });
  await expect.poll(() => paintsCorner("Right")).toEqual({ left: true, right: false });
});

test("the liquid metal rim follows the control's corners in every corner shape", async ({ page }) => {
  await pinSkin(page, "liquid-metal");
  await page.goto("/components/button");
  const button = page.getByRole("button", { name: "Surface", exact: true }).first();
  await expect(button).toHaveAttribute("data-liquid-metal-ready", "true");
  await page.addStyleTag({
    content: `
      * { transition: none !important; animation: none !important; }
      [data-liquid-metal] { color: transparent !important; background: white !important; border-radius: 10px !important; box-shadow: none !important; text-shadow: none !important; }
      [data-extension-node="liquid-metal-inner"] { visibility: hidden; }
      [data-extension-node="liquid-metal-canvas"] { filter: brightness(0); }
    `,
  });

  /** How many pixels of the rim a diagonal line crosses at each corner. */
  const cornerRims = async () => {
    const screenshot = await button.screenshot();
    return page.evaluate(
      async (source) => {
        const image = new Image();
        image.src = source;
        await image.decode();
        const { width, height } = image;
        const pixels = Object.assign(document.createElement("canvas"), { width, height }).getContext("2d");
        if (!pixels) throw new Error("no 2d context");
        pixels.drawImage(image, 0, 0);
        const isRim = (x: number, y: number) => (pixels.getImageData(x, y, 1, 1).data[0] ?? 255) < 225;
        const diagonal = Array.from({ length: Math.floor(height / 2) - 1 }, (_, step) => step);
        return {
          topLeft: diagonal.filter((step) => isRim(step, step)).length,
          topRight: diagonal.filter((step) => isRim(width - 1 - step, step)).length,
          bottomLeft: diagonal.filter((step) => isRim(step, height - 1 - step)).length,
          bottomRight: diagonal.filter((step) => isRim(width - 1 - step, height - 1 - step)).length,
        };
      },
      `data:image/png;base64,${screenshot.toString("base64")}`,
    );
  };

  for (const shape of ["round", "squircle", "bevel", "scoop", "notch", "square"]) {
    await page.locator("html").evaluate((html, value) => html.style.setProperty("--corner-shape", value), shape);
    await expect
      .poll(async () => Object.values(await cornerRims()).filter((pixels) => pixels < 1 || pixels > 3), { message: `${shape} corners` })
      .toEqual([]);
  }
});
