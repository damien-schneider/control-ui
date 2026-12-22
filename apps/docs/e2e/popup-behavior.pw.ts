import { expect, type Locator, type Page, test } from "@playwright/test";
import { settleAnimations } from "./browser-test-helpers";
import { serveFixture } from "./fixtures/serve-fixture";

const PHONE = { width: 390, height: 844 };

async function openCase(page: Page, name: string, search = "") {
  await serveFixture(page, "popup-behavior", { search: `?case=${name}${search}`, skin: "none" });
}

async function expectInsideWindow(page: Page, surface: Locator) {
  await expect(surface).toBeVisible();
  await settleAnimations(page);
  await expect
    .poll(() =>
      surface.evaluate((element) => {
        const { top, right, bottom, left } = element.getBoundingClientRect();
        return top >= 0 && left >= 0 && bottom <= innerHeight && right <= innerWidth;
      }),
    )
    .toBe(true);
}

for (const surface of ["dialog", "sheet"]) {
  test(`a non-modal ${surface} leaves the page behind it usable`, async ({ page }) => {
    await openCase(page, `${surface}-modality`, "&modal=false");
    await page.getByRole("button", { name: "Open" }).click();
    const popup = page.getByRole("dialog", { name: "Notes" });
    await expect(popup).toBeVisible();
    await expect(popup).not.toHaveAttribute("aria-modal");
    await page.getByRole("button", { name: "Page action 0" }).click();
    await expect(page.getByRole("button", { name: "Page action 1" })).toBeVisible();
    await expect(popup).toBeVisible();
  });

  test(`a modal ${surface} announces itself and covers the page`, async ({ page }) => {
    await openCase(page, `${surface}-modality`, "&modal=true");
    await page.getByRole("button", { name: "Open" }).click();
    await expect(page.getByRole("dialog", { name: "Notes" })).toHaveAttribute("aria-modal", "true");
    await expect(page.locator('[data-popup-part="backdrop"]')).toBeVisible();
  });
}

test("a responsive dialog stays open when its close is canceled", async ({ page }) => {
  await openCase(page, "responsive-dialog-cancel");
  await page.getByRole("button", { name: "Open" }).click();
  const dialog = page.getByRole("dialog", { name: "Unsaved draft" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await settleAnimations(page);
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute("data-open");
});

test("a rich tooltip stays open when its dismissal is canceled", async ({ page }) => {
  await openCase(page, "rich-tooltip-cancel");
  const hint = page.getByRole("dialog", { name: "Try this" });
  await expect(hint).toBeVisible();
  await hint.getByRole("button").click();
  await settleAnimations(page);
  await expect(hint).toBeVisible();
  await expect(hint).toHaveAttribute("data-open");
});

test("a long rich tooltip fits the window and scrolls its description", async ({ page }) => {
  await page.setViewportSize(PHONE);
  await openCase(page, "rich-tooltip-long");
  const hint = page.getByRole("dialog", { name: "Release notes" });
  await expectInsideWindow(page, hint);
  await expectInsideWindow(page, hint.getByRole("button"));
  expect(await hint.locator('[data-slot="description"]').evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
});

test("a right drawer stays on the right in RTL, where it is swiped away", async ({ page }) => {
  await openCase(page, "drawer-right", "&dir=rtl");
  await page.getByRole("button", { name: "Open" }).click();
  const drawer = page.getByRole("dialog", { name: "Filters" });
  await expect(drawer).toBeVisible();
  await settleAnimations(page);
  expect(await drawer.evaluate((element) => innerWidth - element.getBoundingClientRect().right)).toBe(0);
});

test("a drawer opens at its first snap point with its footer on screen", async ({ page }) => {
  await page.setViewportSize(PHONE);
  await openCase(page, "drawer-snap");
  await page.getByRole("button", { name: "Open" }).click();
  const drawer = page.getByRole("dialog", { name: "Places" });
  await expect(drawer).toBeVisible();
  await settleAnimations(page);
  const top = await drawer.evaluate((element) => element.getBoundingClientRect().top);
  expect(Math.abs(top - PHONE.height * 0.6)).toBeLessThan(2);
  await expectInsideWindow(page, drawer.getByRole("button", { name: "Close" }));
});

test("a drawer without snap points follows a swipe down instead of growing", async ({ page }) => {
  await page.setViewportSize(PHONE);
  await openCase(page, "drawer-bottom");
  await page.getByRole("button", { name: "Open" }).click();
  const drawer = page.getByRole("dialog", { name: "Filters" });
  await expect(drawer).toBeVisible();
  await settleAnimations(page);
  const boundsOf = () => drawer.evaluate((element) => ({ top: element.getBoundingClientRect().top, height: element.clientHeight }));
  const resting = await boundsOf();
  const title = await drawer.getByRole("heading", { name: "Filters" }).boundingBox();
  if (!title) throw new Error("The drawer title is not laid out");
  await page.mouse.move(title.x + 20, title.y + 5);
  await page.mouse.down();
  await page.mouse.move(title.x + 20, title.y + 65, { steps: 6 });
  await expect(drawer).toHaveAttribute("data-swiping", "");
  const swiped = await boundsOf();
  await page.mouse.up();
  expect(swiped.top - resting.top).toBeGreaterThan(40);
  expect(swiped.height).toBe(resting.height);
});

test("a menu placed beside a full-width trigger stays on a phone screen", async ({ page }) => {
  await page.setViewportSize(PHONE);
  await openCase(page, "dropdown-side");
  await page.getByRole("button", { name: "Open" }).click();
  await expectInsideWindow(page, page.getByRole("menu"));
});

test("a menu shortcut keeps its key order in RTL", async ({ page }) => {
  await openCase(page, "dropdown-side", "&dir=rtl");
  await page.getByRole("button", { name: "Open" }).click();
  const shortcut = page.getByRole("menu").locator('[data-slot="shortcut"]');
  await expect(shortcut).toBeVisible();
  const [modifier, key] = await shortcut.evaluate((element) => {
    const text = element.firstChild;
    if (!text) throw new Error("Missing shortcut text");
    return [0, 1].map((offset) => {
      const range = document.createRange();
      range.setStart(text, offset);
      range.setEnd(text, offset + 1);
      return range.getBoundingClientRect().left;
    });
  });
  expect(modifier).toBeLessThan(key);
});

test("a panel taller than the window scrolls to its last link under a fixed header", async ({ page }) => {
  await openCase(page, "navigation-long");
  await page.getByRole("button", { name: "Guides" }).click();
  const lastLink = page.getByRole("link", { name: "Entry 60" });
  await expect(lastLink).toBeVisible();
  await settleAnimations(page);
  await page.locator('[data-popup-kind="navigation-menu"][data-slot="content"]').hover();
  await page.mouse.wheel(0, 10_000);
  await expectInsideWindow(page, lastLink);
});

test("after a canceled clear, a combobox with a disabled selected item still accepts new items", async ({ page }) => {
  await openCase(page, "combobox-cancel");
  const input = page.getByRole("combobox", { name: "Entry" });
  await input.focus();
  await input.press("Escape");
  await input.click();
  await expect(page.getByRole("option", { name: "Entry 1", exact: true })).toHaveAttribute("aria-selected", "true");
  await page.getByRole("option", { name: "Entry 2", exact: true }).click();
  await expect(page.getByRole("option", { name: "Entry 2", exact: true })).toHaveAttribute("aria-selected", "true");
});

test("a popover resolves a className function from its state", async ({ page }) => {
  await openCase(page, "popover-class");
  await page.getByRole("button", { name: "Open" }).click();
  await expect(page.locator('[data-popup-kind="popover"][data-slot="content"]')).toHaveClass(/consumer-open/);
});

test("toasts on the top edge stack into the window and share their state with the toaster's children", async ({ page }) => {
  await openCase(page, "toast-side");
  await page.getByRole("button", { name: "Notify" }).click();
  await expect(page.getByText("3 toasts")).toBeVisible();
  const toaster = page.getByTestId("toaster");
  await expect(toaster).toHaveAttribute("data-side", "top");
  const toasts = toaster.locator('[data-popup-part="surface"]');
  const oldest = toasts.filter({ hasText: "One" });
  await toasts.first().hover();
  await expect(oldest).toHaveAttribute("data-expanded");
  await expectInsideWindow(page, oldest);
  const tops = await toasts.evaluateAll((roots) => roots.map((root) => root.getBoundingClientRect().top));
  expect(tops.length).toBe(3);
  expect(tops.toSorted((first, second) => first - second)).toEqual(tops);
  expect(new Set(tops).size).toBe(3);
});

test.describe("trigger menu in a textarea", () => {
  test.beforeEach(async ({ page }) => {
    await openCase(page, "trigger-menu");
    await page.getByRole("textbox", { name: "Message" }).click();
    await page.keyboard.type("@sa");
    await expect(page.getByRole("option", { name: "Samuel" })).toBeVisible();
  });

  test("forwards props to its surface", async ({ page }) => {
    await expect(page.getByTestId("people-menu")).toHaveAttribute("data-slot", "root");
  });

  test("names its list after the textarea and its group after the group label", async ({ page }) => {
    await expect(page.getByRole("listbox", { name: "Message" })).toBeVisible();
    await expect(page.getByRole("group", { name: "People" })).toBeVisible();
  });

  test("a commit that leaves the trigger text in place does not reopen it", async ({ page }) => {
    await page.keyboard.press("Enter");
    await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("@Sam");
    await settleAnimations(page);
    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  test("Shift+Tab moves focus instead of committing", async ({ page }) => {
    await page.keyboard.press("Shift+Tab");
    await expect(page.getByRole("button", { name: "Before" })).toBeFocused();
    await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("@sa");
  });

  test("Shift+Enter inserts a line break instead of committing", async ({ page }) => {
    await page.keyboard.press("Shift+Enter");
    await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("@sa\n");
  });

  test("follows the textarea when the page scrolls", async ({ page }) => {
    const gap = () =>
      page.evaluate(() => {
        const menu = document.querySelector('[data-control-ui="trigger-menu"][data-slot="root"]');
        const input = document.querySelector("textarea");
        return menu && input ? Math.round(menu.getBoundingClientRect().top - input.getBoundingClientRect().top) : null;
      });
    await settleAnimations(page);
    const before = await gap();
    await page.evaluate(async () => {
      scrollTo(0, 60);
      for (let frame = 0; frame < 5; frame += 1) await new Promise(requestAnimationFrame);
    });
    await expect.poll(gap).toBe(before);
  });
});
