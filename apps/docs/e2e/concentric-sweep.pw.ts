import { expect, type Page, test } from "@playwright/test";
import { componentEntries } from "../app/(features)/catalog/components";
import { kitEntries } from "../app/(features)/catalog/kits";
import { MODE_LOCKED_SKINS } from "../components/theme";
import { waitForReactHydration } from "./browser-test-helpers";
import { findConcentricOffenders } from "./concentric-geometry";
import { describeSurface, openSurfaceIn, portalledSurfaces } from "./portalled-surfaces";
import { applyTheme, type Mode, SKINS } from "./theme-sweep";

const entryPages = [...componentEntries.map((entry) => `/components/${entry.id}`), ...kitEntries.map((entry) => `/kits/${entry.id}`)];

/** Consumer-owned content: the container cannot know where the app places it, so no recipe can fit its corner. */
const CONSUMER_CORNERS = ["/components/sidebar button/trigger in sidebar/inset"];

/** Diff rows stack edge to edge into one gutter column, so no row has a corner of its own: the root cuts the column on its curve. */
const STACKED_ROWS = ["/components/code-diff code-diff/line-button in code-diff/root"];

const EXEMPT = [...CONSUMER_CORNERS, ...STACKED_ROWS];

type ApplySkin = (page: Page, skin: string, mode: Mode) => Promise<unknown>;

async function sweepSkins(page: Page, route: string, applySkin: ApplySkin = applyTheme): Promise<string[]> {
  const skinsByOffender = new Map<string, string[]>();
  for (const skin of SKINS) {
    await applySkin(page, skin, MODE_LOCKED_SKINS[skin] ?? "light");
    for (const offender of await page.evaluate(findConcentricOffenders)) {
      skinsByOffender.set(offender, [...(skinsByOffender.get(offender) ?? []), skin]);
    }
  }
  return [...skinsByOffender]
    .map(([offender, skins]) => `${route} ${offender} [${skins.join(", ")}]`)
    .filter((line) => !EXEMPT.some((exempt) => line.startsWith(exempt)));
}

async function open(page: Page, route: string) {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(route);
  await page.waitForLoadState("networkidle");
  // The skin provider stamps the stored skin while hydrating, which would undo one applied before it.
  await waitForReactHydration(page.locator("main button").first());
  await expect(page.locator("[data-preview-loading]")).toHaveCount(0, { timeout: 60_000 });
}

for (const route of entryPages) {
  test(`nested corners on ${route} stay concentric across skins`, async ({ page }) => {
    await open(page, route);
    expect(await sweepSkins(page, route)).toEqual([]);
  });
}

for (const target of portalledSurfaces) {
  test(`nested corners in ${describeSurface(target)} stay concentric across skins`, async ({ page }) => {
    await open(page, target.route);
    const offenders = await sweepSkins(page, target.route, (_, skin, mode) => openSurfaceIn(page, target, skin, mode));
    expect(offenders).toEqual([]);
  });
}
