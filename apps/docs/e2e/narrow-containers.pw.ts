import { expect, type Page, test } from "@playwright/test";
import { pinSkin, waitForReactHydration } from "./browser-test-helpers";

const pages = [
  "calendar",
  "chart",
  "color-picker",
  "input-otp",
  "navigation-menu",
  "pagination",
  "progressive-blur",
  "resizable",
  "toolbar",
];

/** Controls that stick out of the preview frame they stand in, apart from the ones a scroll container or a popup holds. */
function controlsOutsideTheirFrame(page: Page) {
  return page.evaluate(() => {
    const isHeld = (control: Element, frame: Element) => {
      for (let element = control; element !== frame && element.parentElement; element = element.parentElement) {
        const { overflowX, position } = getComputedStyle(element);
        if (position === "absolute" || position === "fixed" || (element !== control && overflowX !== "visible")) return true;
      }
      return false;
    };
    return [...document.querySelectorAll('[role="tabpanel"]')].flatMap((frame) => {
      const { left, right } = frame.getBoundingClientRect();
      return [...frame.querySelectorAll("[data-control-family]")]
        .filter((control) => {
          const box = control.getBoundingClientRect();
          return box.width > 1 && (box.right > right + 1 || box.left < left - 1) && !isHeld(control, frame);
        })
        .map((control) => `${control.getAttribute("data-control-family")}/${control.getAttribute("data-slot")}`);
    });
  });
}

test.use({ viewport: { width: 320, height: 844 }, isMobile: true, hasTouch: true });

for (const skin of ["linear", "rig", "sketch", "xp"]) {
  test(`${skin} keeps every example inside its frame on a 320px phone`, async ({ page }) => {
    await pinSkin(page, skin);
    for (const component of pages) {
      await page.goto(`/components/${component}`);
      await waitForReactHydration(page.getByRole("tab", { name: "Preview" }).first());
      await expect(page.locator("[data-preview-loading]")).toHaveCount(0);
      await expect.poll(() => controlsOutsideTheirFrame(page), { message: component }).toEqual([]);
    }
  });
}

test("a calendar narrows with its container and keeps its day size when there is room", async ({ page }) => {
  await pinSkin(page, "mastra");
  await page.goto("/components/calendar");
  const calendar = page.locator('[data-control-family="calendar"][data-slot="root"]').first();
  const day = calendar.locator('[data-slot="day"]').first();
  const widthOf = async (inlineSize: string) => {
    await calendar.evaluate((element, size) => {
      if (element.parentElement) element.parentElement.style.inlineSize = size;
    }, inlineSize);
    const [grid, cell] = [await calendar.boundingBox(), await day.boundingBox()];
    return { calendar: grid?.width ?? 0, day: Math.round(cell?.width ?? 0) };
  };
  expect((await widthOf("500px")).day).toBe(44);
  const narrow = await widthOf("260px");
  expect(narrow.calendar).toBeLessThanOrEqual(260);
  expect(narrow.day).toBeGreaterThanOrEqual(24);
});
