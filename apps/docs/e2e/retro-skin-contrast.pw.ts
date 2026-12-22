import { expect, test } from "@playwright/test";
import { renderedContrast, waitForReactHydration } from "./browser-test-helpers";

for (const [skin, mode] of [
  ["xp", "light"],
  ["xp", "dark"],
  ["windows-98", "light"],
]) {
  test(`${skin} ${mode}: user messages and selected tree rows remain readable`, async ({ page }) => {
    await page.addInitScript(
      ({ skinId, colorMode }) => {
        localStorage.setItem(
          "control-ui:theme-editor:v2",
          JSON.stringify({ skin: skinId, overrides: {}, light: {}, dark: {}, textFixes: {} }),
        );
        localStorage.setItem("control-ui:theme:v1", colorMode);
      },
      { skinId: skin, colorMode: mode },
    );
    await page.goto("/kits/chat-message");
    const userMessage = '[data-control-family="chat-message"][data-slot="content"][data-role="user"]';
    await expect(page.locator(userMessage).first()).toBeVisible();
    expect(await renderedContrast(page, userMessage, userMessage)).toBeGreaterThanOrEqual(4.5);
    await page.goto("/components/tree");
    const selectedRow = '[data-control-family="tree"][data-slot="item-trigger"][data-selected]';
    const selectionIndicator = '[data-control-family="tree"] > [data-control-family="track-highlight"][data-slot="root"]';
    const tree = page
      .locator('[data-control-family="tree"][data-slot="root"]')
      .filter({ has: page.locator(selectedRow) })
      .first();
    await expect(page.locator(selectedRow).first()).toBeVisible();
    await waitForReactHydration(page.locator(selectedRow).first());
    await expect.poll(() => renderedContrast(page, selectedRow, selectionIndicator)).toBeGreaterThanOrEqual(4.5);
    await page.locator(selectedRow).first().hover();
    await expect(tree).not.toHaveAttribute("data-track-hover");
    await expect.poll(() => renderedContrast(page, selectedRow, selectionIndicator)).toBeGreaterThanOrEqual(4.5);
    // Hovering another row slides the highlight away, leaving the selected label on the bare tree.
    await tree.locator('[data-control-family="tree"][data-slot="item-trigger"]').filter({ hasText: /^lib$/ }).hover();
    await expect(tree).toHaveAttribute("data-track-hover", "");
    await expect.poll(() => renderedContrast(page, selectedRow, selectionIndicator)).toBeGreaterThanOrEqual(4.5);
  });
}
