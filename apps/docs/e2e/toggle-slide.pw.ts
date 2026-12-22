import { expect, type Locator, type Page, test } from "@playwright/test";
import { pinSkin, waitForReactHydration } from "./browser-test-helpers";
import { expectHighlightOn } from "./track-highlight-helpers";

const thumbSelector = '[data-control-ui="toggle"][data-track="slide"] > [data-control-family="track-highlight"]';

async function openSlideGroup(page: Page) {
  await page.goto("/components/toggle");
  const group = page.getByRole("group", { name: "Date range", exact: true });
  const week = group.getByRole("button", { name: "Week", exact: true });
  await waitForReactHydration(week);
  await group.scrollIntoViewIfNeeded();
  return { group, week, thumb: group.locator('[data-control-family="track-highlight"]') };
}

function ownPaint(item: Locator) {
  return item.evaluate((node) => {
    const style = getComputedStyle(node);
    return `${style.backgroundColor} ${style.backgroundImage} ${style.boxShadow}`;
  });
}

function slidesTo(item: Locator) {
  return item.evaluate(async (node) => {
    const thumb = node.parentElement?.querySelector('[data-control-family="track-highlight"]');
    if (!(thumb instanceof HTMLElement && node instanceof HTMLElement)) return { animated: false, landed: false };
    let animated = false;
    thumb.addEventListener("transitionrun", () => {
      animated = true;
    });
    node.click();
    for (let frame = 0; frame < 20; frame++) await new Promise(requestAnimationFrame);
    const thumbBox = thumb.getBoundingClientRect();
    const itemBox = node.getBoundingClientRect();
    return { animated, landed: Math.abs(thumbBox.left - itemBox.left) < 1 && Math.abs(thumbBox.width - itemBox.width) < 1 };
  });
}

test.use({ viewport: { width: 1440, height: 1000 } });

test("a sliding toggle group moves one thumb to the pressed item, which drops its own fill", async ({ page }) => {
  await pinSkin(page, "refined");
  await page.addInitScript((selector) => {
    const record: number[] = [];
    Object.assign(window, { thumbAnimationsOnFirstPaint: record });
    new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        const target = mutation.target;
        if (target instanceof HTMLElement && target.matches(selector) && target.hasAttribute("data-visible")) {
          record.push(target.getAnimations().length);
        }
      }
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-visible"] });
  }, thumbSelector);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const { group, week, thumb } = await openSlideGroup(page);
  const day = group.getByRole("button", { name: "Day", exact: true });
  const quarter = group.getByRole("button", { name: "Quarter", exact: true });

  await expect(thumb).toHaveCount(1);
  await expect(week).toHaveAttribute("aria-pressed", "true");
  await expectHighlightOn(thumb, week);
  const firstPaint: unknown = await page.evaluate(() => Reflect.get(window, "thumbAnimationsOnFirstPaint"));
  expect(firstPaint).toEqual([0]);
  const idlePaint = await ownPaint(day);
  expect(await ownPaint(week)).toBe(idlePaint);
  await expect(thumb).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(week).toHaveCSS(
    "color",
    await week.evaluate((node) => getComputedStyle(node).getPropertyValue("--cui-button-active-foreground").trim()),
  );

  expect(await slidesTo(quarter)).toEqual({ animated: true, landed: true });
  await expect(quarter).toHaveAttribute("aria-pressed", "true");
  await expect(week).toHaveAttribute("aria-pressed", "false");
  expect(await ownPaint(quarter)).toBe(idlePaint);
  await expect(thumb).toHaveCount(1);

  await quarter.evaluate((node) => node.style.setProperty("min-width", "12rem"));
  await expectHighlightOn(thumb, quarter);
  await thumb.evaluate(async (node) => {
    for (let still = 0; still < 10; still = node.getAnimations().length > 0 ? 0 : still + 1) {
      await new Promise(requestAnimationFrame);
    }
  });

  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await slidesTo(day)).toEqual({ animated: false, landed: true });
});

for (const skin of ["refined", "xp", "liquid-metal"]) {
  test(`${skin}: the pressed toggle hands its pressed paint to the thumb`, async ({ page }) => {
    await pinSkin(page, skin);
    const { group, week, thumb } = await openSlideGroup(page);
    await expectHighlightOn(thumb, week);
    const day = group.getByRole("button", { name: "Day", exact: true });
    const distinctPaints = async (...items: Locator[]) => new Set(await Promise.all(items.map(ownPaint))).size;
    await expect.poll(() => distinctPaints(week, day)).toBe(1);
    for (const variant of ["surface", "solid"]) {
      await group.evaluate((node, value) => {
        for (const item of node.querySelectorAll<HTMLElement>('[data-slot="root"]')) item.dataset.variant = value;
      }, variant);
      await expect.poll(() => distinctPaints(week, day)).toBe(1);
    }

    const unslid = page.getByRole("group", { name: "View mode", exact: true });
    const grid = unslid.getByRole("button", { name: "Grid", exact: true });
    await expect(grid).toHaveAttribute("aria-pressed", "true");
    await expect.poll(() => distinctPaints(grid, unslid.getByRole("button", { name: "List", exact: true }))).toBe(2);
  });
}
