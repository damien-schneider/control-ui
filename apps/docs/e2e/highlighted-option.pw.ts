import { expect, type Page, test } from "@playwright/test";
import { THEME_STORAGE_KEY } from "@/components/theme";
import { pinSkin, renderedContrast, waitForReactHydration } from "./browser-test-helpers";

async function openPage(page: Page, path: string, skin: string, mode: string) {
  await pinSkin(page, skin);
  await page.addInitScript(({ key, value }) => localStorage.setItem(key, value), { key: THEME_STORAGE_KEY, value: mode });
  await page.goto(path);
  await expect(page.locator("html")).toHaveAttribute("data-skin", skin);
}

for (const [skin, mode] of [
  ["modern-apple", "light"],
  ["modern-apple", "dark"],
  ["windows-98", "light"],
  ["xp", "light"],
  ["xp", "dark"],
] as const) {
  test(`${skin} ${mode}: badges stay readable on the option an accent highlights`, async ({ page }) => {
    await openPage(page, "/components/button", skin, mode);
    const search = page.getByRole("button", { name: "Search documentation", exact: true });
    await waitForReactHydration(search);
    await search.click();
    await page.getByRole("dialog").getByRole("combobox").fill("sidebar");
    const badges = '[role="dialog"] [role="option"][data-selected="true"] [data-control-family="badge"]';
    await expect(page.locator(badges)).toHaveCount(2);
    for (const badge of [`${badges}[data-variant="outline"]`, `${badges}[data-variant="default"]`]) {
      expect(await renderedContrast(page, badge, badge)).toBeGreaterThanOrEqual(4.5);
    }
  });

  test(`${skin} ${mode}: a selected combobox option keeps its check on the option an accent highlights`, async ({ page }) => {
    await openPage(page, "/components/combobox", skin, mode);
    const combobox = page.getByRole("tabpanel", { name: "Preview" }).getByRole("combobox").first();
    await waitForReactHydration(combobox);
    await combobox.click();
    const selected = '[role="option"][aria-selected="true"]';
    await page.locator(selected).hover();
    await expect(page.locator(`${selected}[data-highlighted]`)).toHaveCount(1);
    const contrast = () => renderedContrast(page, `${selected} [data-slot="item-indicator"]`, selected);
    await expect.poll(contrast).toBeGreaterThanOrEqual(4.5);
  });
}
