import { expect, test } from "@playwright/test";
import { anatomyPairs } from "../app/(features)/theme-accessibility/anatomy-pairs";
import { CONTRACT_AUDIT_PAIRS } from "../app/(features)/theme-accessibility/audit-contract";
import { waitForThemeEditor } from "./browser-test-helpers";

test("theme accessibility page audits the active mode and filters issues", async ({ page }) => {
  await page.goto("/theme-accessibility");
  const audit = page.getByTestId("theme-accessibility-audit");
  await expect(audit.locator("tbody tr")).toHaveCount(CONTRACT_AUDIT_PAIRS.length);

  const parts = audit.getByRole("table", { name: /^Rendered anatomy/ });
  const partRows = parts.locator("tbody tr");
  await expect(partRows).toHaveCount(60, { timeout: 30_000 });
  await audit.getByRole("button", { name: `Show 300 of ${(anatomyPairs.length - 60).toLocaleString("en")} more` }).click();
  await expect(partRows).toHaveCount(360);

  await audit.getByRole("radio", { name: "Light" }).check({ force: true });
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  const bodyRow = audit.getByRole("row", { name: /Body text on background/ });
  const lightResult = await bodyRow.textContent();

  await audit.getByRole("radio", { name: "Dark" }).check({ force: true });
  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect.poll(() => bodyRow.textContent()).not.toBe(lightResult);

  await audit.getByRole("button", { name: "Show issues only" }).click();
  await expect(audit.getByRole("button", { name: "Show all pairs" })).toBeVisible();
  await expect.poll(() => audit.locator("tbody tr").count()).toBeLessThan(CONTRACT_AUDIT_PAIRS.length);
  expect(await audit.locator("tbody tr").count()).toBeGreaterThan(0);
});

test("theme accessibility page audits the rendered active tab state", async ({ page }) => {
  await page.goto("/theme-accessibility");
  const audit = page.getByTestId("theme-accessibility-audit");
  const activeTabRow = audit.getByRole("row", { name: /Active tab on background/ });
  await expect(activeTabRow).toBeVisible();
  await waitForThemeEditor(page);
  await page.locator("html").evaluate((element) => {
    element.dataset.skin = "refined";
    element.style.setProperty("--foreground", "oklch(0.5 0 0)");
    element.style.setProperty("--background", "oklch(0.5 0 0)");
  });

  await expect(activeTabRow).toContainText("1.00:1");
  await expect(activeTabRow).toContainText("Fail");
});

test("text painted by a clipped background is measured by that background", async ({ page }) => {
  await page.goto("/theme-accessibility");
  const audit = page.getByTestId("theme-accessibility-audit");
  const activeTabRow = audit.getByRole("row", { name: /Active tab on background/ });
  await expect(activeTabRow).toBeVisible();
  await waitForThemeEditor(page);
  await page.addStyleTag({
    content: `[data-control-family="tabs"][data-slot="tab"] {
      color: transparent !important;
      background: linear-gradient(oklch(0.5 0 0), oklch(0.5 0 0)) text !important;
    }`,
  });
  await page.locator("html").evaluate((element) => {
    element.dataset.skin = "refined";
    element.style.setProperty("--background", "oklch(1 0 0)");
    element.style.setProperty("--foreground", "oklch(1 0 0)");
  });

  await expect(activeTabRow).toContainText("Pass");
});

test("the audit summary keeps a readable line beside its controls on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/theme-accessibility");
  const summary = page.getByTestId("theme-accessibility-audit").locator('[data-control-ui="alert"][data-slot="description"]').first();

  await expect.poll(async () => (await summary.boundingBox())?.width ?? 0).toBeGreaterThan(150);
});
