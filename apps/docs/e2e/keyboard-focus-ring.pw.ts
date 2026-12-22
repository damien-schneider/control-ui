import { expect, test } from "@playwright/test";
import { hideUnaskedFocusRings, waitForReactHydration } from "./browser-test-helpers";

type KeyboardGroup = { group: string; route: string; item: string; key?: string };

const keyboardGroups: KeyboardGroup[] = [
  { group: "action bar", route: "/kits/action-bar", item: '[data-control-ui="action-bar"][data-slot="root"] button' },
  { group: "calendar", route: "/components/calendar", item: '[data-control-ui="calendar"][data-slot="day"]' },
  { group: "code diff", route: "/components/code-diff", item: '[data-control-ui="code-diff"][data-slot="line-button"]', key: "ArrowDown" },
  { group: "file explorer", route: "/templates/file-explorer", item: '[role="listbox"] [role="option"]', key: "ArrowDown" },
  { group: "filter bar", route: "/kits/filter-bar", item: '[data-control-ui="filter-bar"][data-slot="segment"]' },
  { group: "icon picker", route: "/components/icon-picker", item: '[data-control-ui="icon-picker"][data-slot="icon"]' },
  { group: "icon picker colors", route: "/components/icon-picker", item: '[data-control-ui="icon-picker"][data-slot="color"]' },
  { group: "menubar", route: "/components/menubar", item: '[role="menubar"] [role="menuitem"]' },
  { group: "navigation menu", route: "/components/navigation-menu", item: '[data-control-ui="navigation-menu"]:is(button, a)' },
  { group: "radio group", route: "/components/radio-group", item: '[data-control-ui="radio-group"][role="radio"]' },
  { group: "tabs", route: "/components/tabs", item: '[data-control-ui="tabs"][role="tab"]' },
  { group: "thread rail", route: "/kits/thread-rail", item: '[data-control-ui="thread-rail"]:is(button)', key: "ArrowDown" },
  { group: "toggle group", route: "/components/toggle", item: '[data-control-ui="toggle"][data-slot="group"] button' },
  { group: "toolbar", route: "/components/toolbar", item: '[data-control-ui="toolbar"][data-slot="root"] button' },
  { group: "tree", route: "/components/tree", item: '[role="treeitem"]', key: "ArrowDown" },
];

for (const { group, route, item, key = "ArrowRight" } of keyboardGroups) {
  test(`${group}: keys show the focus ring after a click`, async ({ page }) => {
    await hideUnaskedFocusRings(page);
    await page.goto(route);
    const clicked = page.locator('main [role="tabpanel"]').locator(item).filter({ visible: true }).first();
    await waitForReactHydration(clicked);
    await clicked.click();
    if (group === "menubar" || group === "navigation menu") {
      await expect(clicked).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Escape");
      await expect(clicked).toHaveAttribute("aria-expanded", "false");
    }
    await clicked.focus();
    const focused = page.locator(":focus");
    const start = await focused.elementHandle();
    await page.keyboard.press(key);
    await expect.poll(() => focused.evaluate((element, before) => element !== before, start)).toBe(true);
    expect(await focused.evaluate((element) => element.matches(":focus-visible"))).toBe(true);
  });
}
