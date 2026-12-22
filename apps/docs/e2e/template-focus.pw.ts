import { expect, test } from "@playwright/test";
import { waitForReactHydration } from "./browser-test-helpers";

test("file explorer keeps keyboard focus through search and breadcrumbs", async ({ page }) => {
  await page.goto("/templates/file-explorer");
  const explorer = page
    .locator('[data-control-ui="sidebar"][data-slot="inset"]')
    .filter({ has: page.getByRole("listbox") })
    .last();
  const search = explorer.getByRole("searchbox", { name: "Search files" });
  await waitForReactHydration(search);

  await search.fill("readme");
  await explorer.getByRole("button", { name: "Clear search" }).click();
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");

  await search.fill("docs");
  await explorer.getByRole("option", { name: /docs/ }).first().press("Space");
  await expect(explorer.getByRole("option", { name: "app", exact: true })).toBeFocused();

  await explorer.getByRole("button", { name: "apps", exact: true }).press("Enter");
  await expect(explorer.getByRole("option", { name: "docs", exact: true })).toBeFocused();
});

test("settings search returns focus to the field when cleared from the mobile sheet", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/templates/settings");
  const trigger = page.locator('[data-control-family="app-shell-header"]').getByRole("button", { name: "Toggle sidebar" });
  await waitForReactHydration(trigger);
  await trigger.click();

  const search = page.getByRole("searchbox", { name: "Search settings" });
  await search.fill("no such setting");
  await page.getByRole("dialog").getByRole("button", { name: "Clear search" }).last().click();
  await expect(search).toBeFocused();
});
