import { expect, type Page, test } from "@playwright/test";
import { waitForReactHydration } from "./browser-test-helpers";

async function expectPublisherAndHost(page: Page) {
  await expect(page).toHaveURL(/\/legal$/);
  await expect(page.getByRole("heading", { level: 1, name: "Legal", exact: true })).toBeVisible();
  await expect(page.locator("#publisher")).toContainText(
    "Damien Schneider, sole trader in France (entrepreneur individuel), SIRET 979 931 888 00023",
  );
  await expect(page.locator("#host")).toContainText("Vercel Inc.");
}

test("a visitor on a desktop reaches the publisher and the host from any page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/get-started");
  await page.getByRole("link", { name: "Legal", exact: true }).click();
  await expectPublisherAndHost(page);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the menu leads to the legal page and closes", async ({ page }) => {
    await page.goto("/get-started");
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await waitForReactHydration(menu);
    await menu.tap();
    const legalLink = page.getByRole("dialog").getByRole("link", { name: "Legal", exact: true });
    await legalLink.tap();
    await expectPublisherAndHost(page);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});

test("the theme generator says where a prompt goes before it is sent", async ({ page }) => {
  await page.goto("/theme-editor");
  const trigger = page.getByRole("button", { name: "Generate a theme" });
  await waitForReactHydration(trigger);
  await trigger.click();
  const composer = page.locator('[data-control-ui="chat-composer"][data-slot="root"]');
  await expect(composer).toContainText("Sent to DeepSeek in China");
  await expect(composer.getByRole("link", { name: "Details" })).toHaveAttribute("href", "/legal#data");
});
