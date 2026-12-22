import { expect, type Page, test } from "@playwright/test";
import { serveFixture } from "./fixtures/serve-fixture";

async function open(page: Page) {
  await serveFixture(page, "color-picker", { skin: "refined" });
  await expect(page.getByLabel("Color value")).toHaveValue("#7038f4");
}

test("picking a color replaces a typed value the input had rejected", async ({ page }) => {
  await open(page);
  const input = page.getByLabel("Color value");
  await input.fill("not a color");
  await input.press("Enter");
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toHaveValue("not a color");

  await page.getByRole("button", { name: "Set color #ef4444" }).click();
  await expect(input).toHaveValue("#ef4444");
  await expect(input).not.toHaveAttribute("aria-invalid");
});

test("a format the parent keeps fixed is not used by the next pick", async ({ page }) => {
  await open(page);
  await page.getByRole("combobox", { name: "Color format" }).click();
  await page.getByRole("option", { name: "RGB" }).click();
  await page.getByRole("button", { name: "Set color #22c55e" }).click();
  await expect(page.getByTestId("color")).toHaveText("#22c55e");
});

test("double-clicking the bare gradient track adds one stop and keeps it", async ({ page }) => {
  await open(page);
  const track = page.getByRole("group", { name: "Gradient stops" });
  const stops = track.getByRole("slider");
  await expect(stops).toHaveCount(2);
  const box = await track.boundingBox();
  if (!box) throw new Error("track is not rendered");
  await page.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2);
  await expect(stops).toHaveCount(3);

  await stops.nth(1).dblclick();
  await expect(stops).toHaveCount(2);
});
