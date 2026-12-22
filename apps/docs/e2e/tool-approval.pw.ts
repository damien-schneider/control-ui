import { expect, test } from "@playwright/test";
import { waitForReactHydration } from "./browser-test-helpers";

test("approval shortcuts act only while focus is inside the card", async ({ page }) => {
  await page.goto("/kits/tool-approval");
  const card = page.locator('[data-control-ui="tool-approval"][data-slot="root"]').first();
  const reset = page.getByRole("button", { name: "Reset", exact: true });

  await waitForReactHydration(card);
  await card.locator('[data-slot="description"]').click();
  await page.keyboard.press("ControlOrMeta+Enter");
  await expect(card.getByText("Approved", { exact: true })).toBeVisible();
  await expect(card.getByRole("button", { name: "Approve" })).toHaveCount(0);

  await reset.click();
  await card.focus();
  await page.keyboard.press("Escape");
  await expect(card.getByText("Denied", { exact: true })).toBeVisible();

  await reset.click();
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  });
  await page.keyboard.press("Escape");
  await expect(card).toHaveAttribute("data-state", "pending");
});

test("the risk badge lines up with the first line of the title, also when the title wraps", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/kits/tool-approval");
  const header = page.locator('[data-control-family="tool-approval"][data-slot="header"]').first();
  const offsetFromFirstLine = () =>
    header.evaluate((element) => {
      const title = element.querySelector('[data-slot="title"]');
      const badge = element.querySelector('[data-control-family="badge"]');
      if (!title || !badge) throw new Error("The header needs a title and a badge");
      const { top, height } = badge.getBoundingClientRect();
      return Math.abs(top + height / 2 - title.getBoundingClientRect().top - Number.parseFloat(getComputedStyle(title).lineHeight) / 2);
    });

  await expect(header.getByText("Medium risk")).toBeVisible();
  await waitForReactHydration(header);
  expect(await offsetFromFirstLine()).toBeLessThanOrEqual(1);
  await header.locator('[data-slot="title"]').evaluate((title) => {
    title.textContent = "Post the weekly churn summary to #revenue";
  });
  expect(await offsetFromFirstLine()).toBeLessThanOrEqual(1);
});
