import { expect, test } from "@playwright/test";
import { cursorAt, interruptCapturedPointer, waitForReactHydration } from "./browser-test-helpers";

const dragCover = "[data-resize-cursor]";

for (const [index, cursor] of [
  [0, "col-resize"],
  [1, "row-resize"],
] as const) {
  test(`panel separator ${index} keeps the resize cursor during drag and restores it afterwards`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/components/resizable");
    const handle = page.getByRole("separator", { name: "Resize panel", exact: true }).nth(index);
    await waitForReactHydration(handle);
    await handle.scrollIntoViewIfNeeded();
    const box = await handle.boundingBox();
    if (!box) throw new Error("Resize handle must be visible");
    const start = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    const awayFromHandle = (distance: number) =>
      index === 0 ? { x: start.x + distance, y: start.y - 40 } : { x: start.x + 40, y: start.y + distance };
    const farAway = { x: 60, y: 300 };
    const originalCursor = await cursorAt(page, farAway);
    const initialSize = await handle.getAttribute("aria-valuenow");

    for (const distance of [-4, 0, 4]) {
      const point = awayFromHandle(distance);
      await page.mouse.move(point.x, point.y);
      await expect(handle).toHaveAttribute("data-separator", "hover");
      expect(await cursorAt(page, point)).toBe(cursor);
    }
    expect(await cursorAt(page, farAway)).toBe(originalCursor);

    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(start.x + (index === 0 ? 50 : 0), start.y + (index === 1 ? 50 : 0), { steps: 5 });
    await expect(handle).not.toHaveAttribute("aria-valuenow", initialSize ?? "");
    await page.mouse.move(farAway.x, farAway.y);
    expect(await cursorAt(page, farAway)).toBe(cursor);
    await page.mouse.up();
    await expect(page.locator(dragCover)).toHaveCount(0);
    expect(await cursorAt(page, farAway)).toBe(originalCursor);
    await handle.press(index === 0 ? "ArrowRight" : "ArrowDown");
    await expect(page.locator(dragCover)).toHaveCount(0);
  });
}

test("a drag keeps following the pointer over an iframe", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/components/resizable");
  const handle = page.getByRole("separator", { name: "Resize panel", exact: true }).first();
  await waitForReactHydration(handle);
  await handle.scrollIntoViewIfNeeded();
  const box = await handle.boundingBox();
  if (!box) throw new Error("Resize handle must be visible");
  await page.evaluate(
    ({ left, top }) => {
      const frame = document.createElement("iframe");
      Object.assign(frame.style, { position: "fixed", left: `${left}px`, top: `${top}px`, width: "200px", height: "200px", zIndex: "999" });
      document.body.append(frame);
    },
    { left: box.x + 20, top: box.y },
  );
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x, y);
  await page.mouse.down();
  await page.mouse.move(box.x + 10, y, { steps: 2 });
  await page.mouse.move(box.x + 80, y, { steps: 5 });
  await expect.poll(async () => Math.round((await handle.boundingBox())?.x ?? 0)).toBeGreaterThan(box.x + 60);
  await page.mouse.up();
  await expect(page.locator(dragCover)).toHaveCount(0);
});

test("floating panel cursor survives pointer capture and clears on cancellation and navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/components/resizable");
  const handle = page.getByRole("separator", { name: "Resize panel", exact: true }).last();
  await waitForReactHydration(handle);
  await handle.scrollIntoViewIfNeeded();
  const box = await handle.boundingBox();
  if (!box) throw new Error("Floating resize handle must be visible");
  const start = { x: box.x, y: box.y + box.height / 2 };
  const farAway = { x: 60, y: 300 };
  const originalCursor = await cursorAt(page, farAway);
  await page.mouse.move(start.x, start.y);
  expect(await cursorAt(page, start)).toBe("col-resize");
  expect(await cursorAt(page, farAway)).toBe(originalCursor);
  await page.mouse.down();
  await page.mouse.move(start.x - 30, start.y, { steps: 3 });
  await expect(handle).toHaveAttribute("aria-valuenow", "270");
  expect(await cursorAt(page, farAway)).toBe("col-resize");
  await interruptCapturedPointer(handle, "pointercancel");
  await expect(page.locator(dragCover)).toHaveCount(0);
  await page.mouse.up();
  expect(await cursorAt(page, farAway)).toBe(originalCursor);

  const moved = await handle.boundingBox();
  if (!moved) throw new Error("Floating resize handle must stay visible");
  await page.mouse.move(moved.x, start.y);
  await page.mouse.down();
  await expect(page.locator(dragCover)).toHaveCount(1);
  await page
    .locator("[data-docs-sidebar-navigation]")
    .getByRole("link", { name: "Button", exact: true })
    .evaluate((node) => {
      if (!(node instanceof HTMLElement)) throw new Error("Navigation link must be an HTML element");
      node.click();
    });
  await expect(page).toHaveURL(/\/components\/button$/);
  await expect(page.locator(dragCover)).toHaveCount(0);
});

test("dragging a panel handle with a pointer focuses it without a keyboard focus ring", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/components/resizable");
  const handle = page.getByRole("separator", { name: "Resize panel", exact: true }).last();
  await waitForReactHydration(handle);
  await handle.scrollIntoViewIfNeeded();
  const box = await handle.boundingBox();
  if (!box) throw new Error("Floating resize handle must be visible");
  await page.mouse.move(box.x, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x - 30, box.y + box.height / 2, { steps: 3 });
  await page.mouse.up();

  await expect(handle).toBeFocused();
  expect(await handle.evaluate((node) => node.matches(":focus-visible"))).toBe(false);
  await expect(handle).toHaveCSS("outline-style", "none");
});

test("a clicked split handle keeps pointer focus but drops its focus paint once the pointer leaves", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/components/resizable");
  const handle = page.getByRole("separator", { name: "Resize panel", exact: true }).first();
  await waitForReactHydration(handle);
  await handle.scrollIntoViewIfNeeded();
  const box = await handle.boundingBox();
  if (!box) throw new Error("Split handle must be visible");
  const resting = await handle.evaluate((node) => getComputedStyle(node).backgroundColor);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.up();
  await page.mouse.move(box.x + 300, box.y + box.height / 2);

  await expect(handle).toBeFocused();
  await expect(handle).toHaveCSS("outline-style", "none");
  await expect(handle).toHaveCSS("background-color", resting);

  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(handle).toBeFocused();
  await expect(handle).not.toHaveCSS("background-color", resting);
});

test("a tree branch below the window follows a panel drag only once it ends", async ({ page }) => {
  await page.goto("/components/resizable");
  const separator = page.locator('#preview [role="separator"]').first();
  await waitForReactHydration(separator);
  const branch = page.locator("#branch");
  await separator.evaluate((handle) => {
    const row = document.createElement("div");
    row.innerHTML = '<div id="branch" class="cui-tree" data-control-family="tree" data-slot="item-content">Files</div>';
    row.style.paddingTop = "200vh";
    handle.previousElementSibling?.firstElementChild?.append(row);
  });
  const width = () => branch.evaluate((element) => element.getBoundingClientRect().width);
  const rowWidth = () => branch.evaluate((element) => element.parentElement?.getBoundingClientRect().width);
  const resting = await width();
  expect(await rowWidth()).toBe(resting);

  const box = await separator.boundingBox();
  if (!box) throw new Error("Panel separator is missing");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x - 20, box.y + box.height / 2);
  await page.mouse.move(box.x - 40, box.y + box.height / 2);
  await expect.poll(rowWidth).toBeLessThan(resting - 20);
  expect(await width()).toBe(resting);
  await page.mouse.up();
  await expect.poll(async () => (await width()) - ((await rowWidth()) ?? 0)).toBe(0);
});
