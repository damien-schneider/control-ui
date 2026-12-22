import { expect, test } from "@playwright/test";
import { pinSkin } from "./browser-test-helpers";

const controlFont = /Control UI MS Sans Serif/;

for (const skin of ["windows-98", "xp"]) {
  test(`${skin} sets its control font on controls and not on the page a sidebar or tabs hold`, async ({ page }) => {
    await pinSkin(page, skin);
    await page.goto("/components/tabs");
    const preview = page.getByRole("tabpanel", { name: "Preview" }).first();
    await expect(preview.getByRole("tab").first()).toHaveCSS("font-family", controlFont);
    await expect(page.locator('[data-control-family="sidebar"][data-slot="root"]').first()).toHaveCSS("font-family", controlFont);
    for (const container of [
      page.getByRole("main"),
      preview,
      preview.locator('[data-control-family="tabs"][data-slot="root"]').first(),
      preview.getByRole("tabpanel").first(),
    ]) {
      await expect(container).not.toHaveCSS("font-family", controlFont);
    }
  });
}
