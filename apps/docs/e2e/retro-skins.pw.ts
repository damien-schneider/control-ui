import { expect, test } from "@playwright/test";
import { pinSkin, waitForReactHydration } from "./browser-test-helpers";

for (const skin of ["xp", "windows-98"]) {
  test(`${skin}: window title and close control stay aligned and keyboard operable`, async ({ page }) => {
    await page.addInitScript((skinId) => {
      localStorage.setItem(
        "control-ui:theme-editor:v2",
        JSON.stringify({ skin: skinId, overrides: {}, light: {}, dark: {}, textFixes: {} }),
      );
      localStorage.setItem("control-ui:theme:v1", "light");
    }, skin);
    await page.goto("/components/dialog");
    const trigger = page.locator("main").getByRole("button", { name: "Edit profile", exact: true });
    await waitForReactHydration(trigger);
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Edit profile" });
    const title = dialog.getByRole("heading", { name: "Edit profile" });
    const close = dialog.getByRole("button", { name: "Close", exact: true });
    await expect(dialog).toBeVisible();
    const titleBox = await title.boundingBox();
    const closeBox = await close.boundingBox();
    if (!titleBox || !closeBox) throw new Error("Window title or close control has no rendered box");
    expect(closeBox.y).toBeGreaterThanOrEqual(titleBox.y);
    expect(closeBox.y + closeBox.height).toBeLessThanOrEqual(titleBox.y + titleBox.height);
    const input = dialog.getByRole("textbox", { name: "Display name" });
    await input.fill("Grace Hopper");
    await expect(input).toHaveValue("Grace Hopper");
    await close.press("Enter");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
}

test.describe("on a touch screen", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  for (const skin of ["xp", "windows-98"]) {
    test(`${skin}: the close control of a drawer is a full touch target`, async ({ page }) => {
      await pinSkin(page, skin);
      await page.goto("/components/responsive-dialog");
      const trigger = page.locator("main").getByRole("button", { name: "Edit profile", exact: true });
      await waitForReactHydration(trigger);
      await trigger.tap();
      const close = page.getByRole("dialog", { name: "Edit profile" }).getByRole("button", { name: "Close", exact: true });
      await expect(close).toHaveCSS("width", "44px");
      await expect(close).toHaveCSS("height", "44px");
    });
  }
});

for (const skin of ["xp", "windows-98", "linear"]) {
  test(`${skin}: slider handles can be dragged from outside the narrow track`, async ({ page }) => {
    await page.addInitScript((skinId) => {
      localStorage.setItem(
        "control-ui:theme-editor:v2",
        JSON.stringify({ skin: skinId, overrides: {}, light: {}, dark: {}, textFixes: {} }),
      );
      localStorage.setItem("control-ui:theme:v1", "light");
    }, skin);
    await page.goto("/components/slider");
    const slider = page.getByRole("slider", { name: "Default slider" }).first();
    await waitForReactHydration(slider);
    const thumb = page.locator('[data-range-kind="slider"][data-slot="thumb"]').first();
    await thumb.scrollIntoViewIfNeeded();
    const thumbBox = await thumb.boundingBox();
    if (!thumbBox) throw new Error("Slider handle has no rendered box");
    const valueBeforeDrag = Number(await slider.getAttribute("aria-valuenow"));
    await page.mouse.move(thumbBox.x + thumbBox.width / 2, thumbBox.y + 2);
    await page.mouse.down();
    await page.mouse.move(thumbBox.x + thumbBox.width / 2 + 50, thumbBox.y + 2, { steps: 10 });
    await page.mouse.up();
    await expect.poll(async () => Number(await slider.getAttribute("aria-valuenow"))).toBeGreaterThan(valueBeforeDrag);
    const valueBeforeKey = Number(await slider.getAttribute("aria-valuenow"));
    await slider.press("ArrowRight");
    await expect(slider).toHaveAttribute("aria-valuenow", String(valueBeforeKey + 1));
  });
}

for (const skin of ["xp", "windows-98"]) {
  test(`${skin}: attachment close control stays compact and removes its file`, async ({ page }) => {
    await page.addInitScript((skinId) => {
      localStorage.setItem(
        "control-ui:theme-editor:v2",
        JSON.stringify({ skin: skinId, overrides: {}, light: {}, dark: {}, textFixes: {} }),
      );
      localStorage.setItem("control-ui:theme:v1", "light");
    }, skin);
    await page.goto("/kits/chat-composer-attachment");
    const remove = page
      .locator("main")
      .getByRole("button", { name: /^Remove / })
      .first();
    await waitForReactHydration(remove);
    const removeLabel = await remove.getAttribute("aria-label");
    const removeBox = await remove.boundingBox();
    if (!removeBox || !removeLabel) throw new Error("Attachment close control is missing");
    expect(removeBox.width).toBeLessThanOrEqual(removeBox.height + 1);
    await remove.click();
    await expect(page.locator("main").getByRole("button", { name: removeLabel, exact: true })).toHaveCount(0);
  });
}

for (const [route, thread] of [
  ["/kits/chat-layout", "kit"],
  ["/templates/team-chat", "template"],
] as const) {
  test(`xp: the ${thread} conversation keeps its scrollbar in the reserved gutter`, async ({ page }) => {
    await pinSkin(page, "xp");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);
    const scrollArea = page
      .locator('#preview [data-control-ui="chat-thread"][data-slot="root"] > [data-scrollbar-gutter="stable"]')
      .first();
    const scrollbar = scrollArea.locator(':scope > [data-slot="scrollbar"][data-orientation="vertical"]');
    await expect(scrollbar).toHaveAttribute("data-has-overflow-y", "");
    const area = await scrollArea.boundingBox();
    const viewport = await scrollArea.locator(":scope > [data-scroll-area-viewport]").boundingBox();
    const bar = await scrollbar.boundingBox();
    if (!area || !viewport || !bar) throw new Error("The conversation scroll area has no rendered box");
    expect(bar.x).toBeGreaterThanOrEqual(viewport.x + viewport.width);
    expect(bar.height).toBeGreaterThanOrEqual(area.height - 4);
    expect(viewport.height).toBeCloseTo(area.height, 0);
  });
}

test("an XP list keeps room for a scrollbar only while it scrolls", async ({ page }) => {
  await pinSkin(page, "xp");
  await page.goto("/components/autocomplete");
  const input = page.locator('main [data-field-kind="autocomplete"][data-slot="input"]').first();
  await waitForReactHydration(input);
  const popup = page.locator('[data-control-family="popup"][data-control-ui="autocomplete"][data-slot="content"]');
  const unusedWidth = () =>
    popup.evaluate((content) => {
      const viewport = content.querySelector('[data-control-family="scroll-area"][data-slot="viewport"]');
      const root = viewport?.closest('[data-control-family="scroll-area"][data-slot="root"]');
      return viewport && root ? root.clientWidth - viewport.clientWidth : Number.NaN;
    });

  await input.fill("ap");
  await expect(popup).toBeVisible();
  await expect.poll(unusedWidth).toBe(0);

  await page.setViewportSize({ width: 1000, height: 320 });
  await input.fill("a");
  await expect(popup.locator('[data-slot="scrollbar"][data-orientation="vertical"]')).toHaveAttribute("data-has-overflow-y", "");
  await expect.poll(unusedWidth).toBeGreaterThan(10);
});

for (const skin of ["xp", "windows-98"]) {
  test(`${skin}: a copy button is as wide as it is tall`, async ({ page }) => {
    await pinSkin(page, skin);
    await page.goto("/create-a-skin");
    const box = await page.locator("main").getByRole("button", { name: "Copy code" }).first().boundingBox();
    expect(box?.width).toBe(box?.height);
  });

  test(`${skin}: the action on the selected sidebar row keeps its color when hovered`, async ({ page }) => {
    await pinSkin(page, skin);
    await page.goto("/components/sidebar");
    const action = page.locator('main [data-slot="menu-button"][data-active] ~ [data-slot="menu-action"]').first();
    await waitForReactHydration(action);
    await action.scrollIntoViewIfNeeded();
    const colorOf = () => action.evaluate((element) => getComputedStyle(element).color);
    const resting = await colorOf();
    await action.hover();
    await expect(action).toHaveCSS("color", resting);
    await expect(action).toHaveCSS("background-image", "none");
  });
}
