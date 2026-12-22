import { expect, type Locator, type Page, test } from "@playwright/test";
import { familyClass } from "../scripts/control-anatomy";
import { buildKnobReachabilityProbe } from "../scripts/knob-sentinels";
import { pinSkin, waitForReactHydration } from "./browser-test-helpers";
import { describeSurface, openSurface, portalledSurfaces, surfacesInContract } from "./portalled-surfaces";

const probe = buildKnobReachabilityProbe();

const galleries = ["/components", "/kits"];

/** react-resizable-panels puts a panel's class on the element inside it, so the recipe reaches the panel through its group. */
const PARTS_WITHOUT_A_CLASS = ["resizable/panel"];

/**
 * The probe keys knobs by family and slot, so a layout wrapper shares an anatomy with the control it holds. A part
 * the recipe never values (the knob still resolves its `@property` initial value without the probe) is no paint site.
 * The docs shell tunes knobs on its own chrome, so each check reads only the surface it is about. A surface is read
 * while it renders: `content-visibility` skips an off-screen preview, and the parts of a size container inside it
 * keep the style they had before the probe toggled.
 */
async function collectOffenders(surfaces: Locator): Promise<string[]> {
  return surfaces.evaluateAll(
    (surfaceElements, { expected, knobsByFamily, familyClassPrefix, partsWithoutAClass }) => {
      const probeStyle = document.querySelector("style[data-knob-probe]");
      if (!(probeStyle instanceof HTMLStyleElement)) throw new Error("The knob probe stylesheet is missing");
      const unvalued = document.createElement("div");
      document.documentElement.append(unvalued);
      const initialStyle = getComputedStyle(unvalued);

      const painted = new Set(
        surfaceElements.flatMap((surface) => [
          ...(surface.hasAttribute("data-control-family") ? [surface] : []),
          ...surface.querySelectorAll("[data-control-family]"),
        ]),
      );
      const parts = [...painted].map((element) => {
        const family = element.getAttribute("data-control-family") ?? "";
        const part = element.getAttribute(`data-${family}-part`) ?? element.getAttribute("data-slot") ?? "";
        const inline = element instanceof HTMLElement ? element.style : undefined;
        const knobs = [...new Set([...(knobsByFamily[family]?.[""] ?? []), ...(knobsByFamily[family]?.[part] ?? [])])].filter(
          (knob) => !inline?.getPropertyValue(knob),
        );
        return { element, family, part, knobs };
      });

      probeStyle.disabled = true;
      const valuedByRecipe = parts.map(({ element, knobs }) => {
        const style = getComputedStyle(element);
        return new Set(knobs.filter((knob) => style.getPropertyValue(knob) !== initialStyle.getPropertyValue(knob)));
      });
      probeStyle.disabled = false;
      unvalued.remove();

      return parts.flatMap(({ element, family, part, knobs }, index) => {
        const style = getComputedStyle(element);
        const identity = element.getAttribute("data-control-ui") ?? element.tagName.toLowerCase();
        const lookupClass = `${familyClassPrefix}${family}`;
        if (!element.classList.contains(lookupClass) && !partsWithoutAClass.includes(`${family}/${part}`))
          return [`${identity} ${family}/${part} is painted by no recipe without .${lookupClass}`];
        return knobs
          .filter((knob) => valuedByRecipe[index].has(knob))
          .map((knob) => ({ knob, resolved: style.getPropertyValue(knob).trim() }))
          .filter(({ knob, resolved }) => resolved !== expected[knob])
          .map(({ knob, resolved }) => `${identity} ${family}/${part} ${knob} = ${resolved || "<unset>"}`);
      });
    },
    {
      expected: probe.expected,
      knobsByFamily: probe.knobsByFamily,
      familyClassPrefix: familyClass(""),
      partsWithoutAClass: PARTS_WITHOUT_A_CLASS,
    },
  );
}

async function reValueEveryKnob(page: Page) {
  await page.evaluate((css) => {
    const probeStyle = document.createElement("style");
    probeStyle.dataset.knobProbe = "";
    probeStyle.textContent = css;
    document.head.append(probeStyle);
  }, probe.css);
}

/** A preview mounts near the viewport and is styled while it is on screen, so a viewport as tall as the gallery holds them all at once. */
async function showEveryPreview(page: Page, previews: Locator) {
  const width = page.viewportSize()?.width ?? 1280;
  const bottomOfLast = () => previews.last().evaluate((preview) => Math.ceil(preview.getBoundingClientRect().bottom));
  await expect
    .poll(async () => {
      const height = await bottomOfLast();
      await page.setViewportSize({ width, height });
      return (await bottomOfLast()) - height;
    })
    .toBeLessThanOrEqual(0);
  await expect(page.locator('[data-gallery-preview-state="deferred"], [data-gallery-preview] [data-preview-loading]')).toHaveCount(0);
}

test.beforeEach(async ({ page }) => {
  await pinSkin(page, "refined");
});

for (const gallery of galleries) {
  test(`every knob a recipe paints reaches the part it paints in ${gallery}`, async ({ page }) => {
    await page.goto(gallery);
    const previews = page.locator("[data-gallery-preview]");
    await waitForReactHydration(previews.first());
    await showEveryPreview(page, previews);
    await reValueEveryKnob(page);
    expect([...new Set(await collectOffenders(previews))].sort()).toEqual([]);
  });
}

test("every portalled surface in the skin contract is opened by a sweep", () => {
  expect([...new Set(portalledSurfaces.map(({ surface }) => surface))].sort()).toEqual(surfacesInContract().sort());
});

for (const target of portalledSurfaces) {
  test(`every knob a recipe paints reaches the part it paints in ${describeSurface(target)}`, async ({ page }) => {
    await page.goto(target.route);
    await waitForReactHydration(page.locator("main button").first());
    const surface = await openSurface(page, target);
    await reValueEveryKnob(page);
    // The backdrop, the positioner and the arrow sit beside the surface in its portal.
    const portal = surface.locator("xpath=ancestor-or-self::*[parent::body]");
    expect([...new Set(await collectOffenders(portal))].sort()).toEqual([]);
  });
}
