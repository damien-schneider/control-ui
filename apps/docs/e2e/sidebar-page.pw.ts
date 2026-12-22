import { expect, type Page, test } from "@playwright/test";
import { THEME_EDITOR_STORAGE_KEY } from "@/components/theme";
import { waitForReactHydration } from "./browser-test-helpers";

test.beforeEach(async ({ page }) => {
  await page.addInitScript((storageKey) => {
    localStorage.setItem(storageKey, JSON.stringify({ skin: "refined", mode: "light" }));
  }, THEME_EDITOR_STORAGE_KEY);
});

const insetViewport = (page: Page) =>
  page.locator('[data-control-family="page-layout"][data-slot="root"] > [data-control-family="scroll-area"] > [data-slot="viewport"]');

// Typed, because a Playwright click may scroll the whole page to reach an option while the menu animates.
async function chooseSkin(page: Page, name: string) {
  await page.getByRole("combobox", { name: "Skin", exact: true }).press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.type(name);
  await expect(page.getByRole("option", { name, exact: true })).toBeFocused();
  await page.keyboard.press("Enter");
}

test("page layout scrolls the document while navigation and controls remain reachable", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/components/button");
  const rail = page.getByRole("separator", { name: "Resize sidebar", exact: true });
  await expect(rail).toHaveAttribute("data-resize-ready", "");
  const sidebar = page.locator('[data-docs-shell] > [data-control-family="sidebar"][data-slot="root"]');
  const container = sidebar.locator('[data-slot="container"]');
  const initialTop = await container.evaluate((element) => element.getBoundingClientRect().top);
  const heading = page.getByRole("heading", { name: "Button", level: 1, exact: true });
  expect(await heading.evaluate((element) => element.closest('[data-control-ui="scroll-area"]') === null)).toBe(true);
  await page.mouse.move(950, 700);
  await page.mouse.wheel(0, 650);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(400);
  expect(await container.evaluate((element) => element.getBoundingClientRect().top)).toBe(initialTop);
  await expect(page.getByRole("combobox", { name: "Skin", exact: true })).toBeInViewport();
  await rail.focus();
  await page.keyboard.press("ControlOrMeta+b");
  await expect(sidebar).toHaveAttribute("data-state", "collapsed");
  const trigger = page.getByRole("button", { name: "Toggle sidebar", exact: true });
  await expect(trigger).toBeInViewport();
  await trigger.click();
  await expect(sidebar).toHaveAttribute("data-state", "expanded");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
});

test("the page layout frame reaches the first paint, before any hydration", async ({ page }) => {
  await page.route("**/*", (route) => (route.request().resourceType() === "script" ? route.abort() : route.continue()));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/components/button");

  await expect(page.locator("html")).toHaveAttribute("data-docs-layout", "page");
  const content = page.locator("[data-docs-content]");
  await expect(content).toHaveCSS("margin-top", "0px");
  await expect(content).toHaveCSS("border-top-width", "0px");
  await expect(content).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("mobile page scrolling resumes after closing the navigation drawer", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/components/button");
  const trigger = page.getByRole("button", { name: "Menu", exact: true });
  await waitForReactHydration(trigger);
  await expect(insetViewport(page)).toHaveCount(0);
  await page.mouse.move(280, 600);
  await page.mouse.wheel(0, 600);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
  await expect(trigger).toBeInViewport();
  await trigger.click();
  const sheet = page.locator('[data-popup-kind="drawer"][data-popup-part="surface"]');
  await expect(sheet).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
  await expect(trigger).toBeFocused();
  const scrollBeforeWheel = await page.evaluate(() => window.scrollY);
  await page.mouse.move(280, 600);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(scrollBeforeWheel);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("scrolling before hydration keeps the reader's place when the document takes over scrolling", async ({ page }) => {
  const hydration = Promise.withResolvers<void>();
  await page.route("**/*.js*", async (route) => {
    await hydration.promise;
    await route.continue();
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/components/button", { waitUntil: "commit" });
  const viewport = insetViewport(page);
  await expect(page.getByRole("heading", { name: "Button", level: 1, exact: true })).toBeVisible();
  await page.mouse.move(280, 600);
  await expect(async () => {
    await page.mouse.wheel(0, 200);
    expect(await viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(300);
  }).toPass();
  hydration.resolve();
  await expect(viewport).toHaveCount(0);
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
});

test("switching skins keeps what the reader typed on the page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/components/input");
  const skinPicker = page.getByRole("combobox", { name: "Skin", exact: true });
  await waitForReactHydration(skinPicker);
  await expect(skinPicker).toHaveText("Refined");
  await expect(page.locator("[data-preview-loading]")).toHaveCount(0);
  const input = page.locator("#preview").getByRole("textbox").first();
  await input.fill("Half a sentence");
  const field = await input.elementHandle();

  for (const [skin, insetViewports] of [
    ["Linear", 1],
    ["Refined", 0],
  ] as const) {
    await chooseSkin(page, skin);
    await expect(insetViewport(page)).toHaveCount(insetViewports);
    await expect(input).toHaveValue("Half a sentence");
    expect(await field?.evaluate((element) => element.isConnected)).toBe(true);
  }
});

test("the table of contents follows the page in whichever container the skin scrolls it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/components/input");
  const skinPicker = page.getByRole("combobox", { name: "Skin", exact: true });
  await waitForReactHydration(skinPicker);
  await expect(skinPicker).toHaveText("Refined");
  const contents = page.getByRole("navigation", { name: "On this page" });

  const readAt = async (section: string) => {
    const heading = page.getByRole("main").getByRole("heading", { name: section, exact: true });
    await heading.evaluate((element) => element.scrollIntoView({ block: "center" }));
    await expect(contents.getByRole("link", { name: section, exact: true })).toHaveAttribute("data-active", "true");
  };

  await readAt("Dependencies");
  await chooseSkin(page, "Linear");
  await expect(insetViewport(page)).toHaveCount(1);
  await readAt("Composition");
  await chooseSkin(page, "Refined");
  await expect(insetViewport(page)).toHaveCount(0);
  await readAt("Dependencies");
});

test("switching skins keeps the reader's place", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/components/button");
  const skinPicker = page.getByRole("combobox", { name: "Skin", exact: true });
  await waitForReactHydration(skinPicker);
  await expect(skinPicker).toHaveText("Refined");
  const viewport = insetViewport(page);
  await expect(viewport).toHaveCount(0);
  await expect(page.locator("[data-preview-loading]")).toHaveCount(0);
  await page.mouse.move(950, 700);
  await page.mouse.wheel(0, 550);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(550);
  const section = page.getByRole("heading", { name: "Composition", exact: true });
  const sectionTop = () => section.evaluate((element) => element.getBoundingClientRect().top);
  const place = await sectionTop();
  const drift = async () => Math.abs((await sectionTop()) - place);
  const skinSpacing = 100;
  await chooseSkin(page, "Linear");
  await expect(viewport).toHaveCount(1);
  await expect.poll(drift).toBeLessThan(skinSpacing);
  await chooseSkin(page, "Refined");
  await expect(viewport).toHaveCount(0);
  await expect.poll(drift).toBeLessThan(skinSpacing);
});

test("a page that scrolls another way opens at its top", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    localStorage.setItem(storageKey, JSON.stringify({ skin: "linear", mode: "light" }));
  }, THEME_EDITOR_STORAGE_KEY);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/components/button");
  const viewport = insetViewport(page);
  const skinPicker = page.getByRole("combobox", { name: "Skin", exact: true });
  await waitForReactHydration(skinPicker);
  await expect(skinPicker).toHaveText("Linear");
  await page.mouse.move(950, 700);
  await page.mouse.wheel(0, 700);
  await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBe(700);
  await page.locator('[data-docs-shell] a[href="/"]').first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(viewport).toHaveCount(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.mouse.wheel(0, 700);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(700);
  await page.goBack();
  await expect(viewport).toHaveCount(1);
});

test("switching skins changes scroll ownership without leaving the page locked", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/components/button");
  const skinPicker = page.getByRole("combobox", { name: "Skin", exact: true });
  await waitForReactHydration(skinPicker);
  await expect(skinPicker).toHaveText("Refined");
  const pageHeading = page.getByRole("heading", { name: "Button", level: 1, exact: true });
  await expect.poll(() => pageHeading.evaluate((element) => element.closest('[data-control-ui="scroll-area"]') === null)).toBe(true);
  await page.mouse.move(950, 700);
  await page.mouse.wheel(0, 550);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
  await skinPicker.click();
  await page.getByRole("option", { name: "Linear", exact: true }).click();
  await expect(page.locator("[data-docs-layout]")).toHaveAttribute("data-docs-layout", "contained");
  const viewport = page.locator('[data-docs-content] [data-control-ui="scroll-area"] [data-slot="viewport"]').first();
  await page.mouse.move(950, 700);
  await page.mouse.wheel(0, 550);
  await expect.poll(() => viewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(300);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await skinPicker.click();
  await page.getByRole("option", { name: "Refined", exact: true }).click();
  await expect(page.locator("[data-docs-layout]")).toHaveAttribute("data-docs-layout", "page");
  await page.mouse.move(950, 700);
  await page.mouse.wheel(0, 550);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
});
