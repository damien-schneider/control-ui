import { expect, type Locator, type Page } from "@playwright/test";
import { collectSkinContract } from "../scripts/skin-contract/collect";
import { applyTheme, type Mode } from "./theme-sweep";

type PortalledSurface = {
  /** `component/part`, as the skin contract names it. */
  surface: string;
  /** Tells apart two looks of one surface on the same page. */
  look?: string;
  route: string;
  open: (page: Page) => Promise<void>;
  /** Escape closes every surface that names no other way. */
  close?: (page: Page) => Promise<void>;
};

/** These share the popup anatomy but render where they are written, so a page or a gallery card already shows them. */
const RENDERED_IN_PLACE = [
  "chat-message/actions-surface",
  "color-picker/panel",
  "command/root",
  "resizable/surface",
  "toolbar/surface",
  "trigger-menu/root",
];

/** The page's own preview: the docs put a menu of their own above it. */
function previewTrigger(page: Page): Locator {
  return page.locator('#preview [role="tabpanel"]').first().locator('[aria-haspopup], [data-slot="trigger"], button, input').first();
}

const press = (page: Page) => previewTrigger(page).click();
// By key: a pointer resting on the trigger would leave it, and close the surface, as soon as anything moves the page.
const reach = async (page: Page) => {
  await page.mouse.move(0, 0);
  await previewTrigger(page).blur();
  await previewTrigger(page).focus();
};
const reachAndEnter = (page: Page) => previewTrigger(page).press("Enter");
const pressForContextMenu = (page: Page) => previewTrigger(page).click({ button: "right" });

const thenSubmenu = (open: PortalledSurface["open"], name: string) => async (page: Page) => {
  await open(page);
  // By key: a pointer resting on the item would leave it, and close the submenu, as soon as a skin changes the row height.
  await page.mouse.move(0, 0);
  await page.getByRole("menuitem", { name }).press("ArrowRight");
};

// By key: the page starts the tour itself, and its first step can lie over the button.
const replayTour = (page: Page) => page.getByRole("button", { name: "Replay the tour" }).press("Enter");
async function replayTourToEnd(page: Page) {
  await replayTour(page);
  for (const title of ["Review pull requests", "Preview sites"]) {
    // The step before is still fading out, with a button of its own.
    await expect(page.getByRole("button", { name: "Next" })).toHaveCount(1);
    await page.getByRole("button", { name: "Next" }).click();
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
  }
}

// The button is hidden from assistive technology until the pointer or the focus reaches the stack.
async function dismissToast(page: Page) {
  await page.locator('[data-popup-kind="toast"][data-slot="root"]').last().hover();
  await page.getByRole("button", { name: "Dismiss notification" }).last().click();
}

export const portalledSurfaces: PortalledSurface[] = [
  { surface: "alert-dialog/content", route: "/components/alert-dialog", open: press },
  { surface: "autocomplete/content", route: "/components/autocomplete", open: (page) => previewTrigger(page).pressSequentially("a") },
  { surface: "color-picker/content", route: "/components/color-picker", open: press },
  { surface: "combobox/content", route: "/components/combobox", open: press },
  { surface: "combobox/content", route: "/kits/filter-bar", open: press },
  { surface: "context-menu/content", route: "/components/context-menu", open: pressForContextMenu },
  { surface: "context-menu/sub-content", route: "/components/context-menu", open: thenSubmenu(pressForContextMenu, "Arrange") },
  { surface: "dialog/content", route: "/components/dialog", open: press },
  { surface: "drawer/content", route: "/components/drawer", open: press },
  { surface: "dropdown-menu/content", route: "/components/dropdown-menu", open: press },
  { surface: "hover-card/content", route: "/components/hover-card", open: reach },
  { surface: "menubar/content", route: "/components/menubar", open: press },
  { surface: "menubar/sub-content", route: "/components/menubar", open: thenSubmenu(press, "Export") },
  { surface: "navigation-menu/viewport", route: "/components/navigation-menu", open: reachAndEnter },
  { surface: "popover/content", route: "/components/popover", open: press },
  { surface: "popover/content", route: "/components/emoji-picker", open: press },
  { surface: "popover/content", route: "/components/phone-input", open: press },
  { surface: "popover/content", route: "/kits/context", open: press },
  { surface: "popover/content", route: "/kits/inline-citation", open: press },
  { surface: "rich-tooltip/content", look: "default tone", route: "/components/rich-tooltip", open: replayTour },
  { surface: "rich-tooltip/content", look: "surface tone", route: "/components/rich-tooltip", open: replayTourToEnd },
  { surface: "select/content", route: "/components/select", open: press },
  {
    surface: "sheet/content",
    route: "/components/sidebar",
    open: (page) => page.getByRole("button", { name: "Edit workspace" }).click(),
  },
  {
    surface: "toast/root",
    route: "/components/toast",
    open: press,
    close: dismissToast,
  },
  { surface: "tooltip/content", route: "/components/tooltip", open: reach },
];

export const describeSurface = ({ surface, look, route }: PortalledSurface) => `${surface}${look ? ` in its ${look}` : ""} on ${route}`;

/** Every surface the skin contract knows that floats above the page. A new one has to join `portalledSurfaces`. */
export function surfacesInContract(): string[] {
  const { surface = [], "list-surface": listSurface = [] } = collectSkinContract().semanticFamilies.popup;
  return [...surface, ...listSurface].map(({ scope, part }) => `${scope}/${part}`).filter((name) => !RENDERED_IN_PLACE.includes(name));
}

export function openedSurface(page: Page, { surface }: PortalledSurface): Locator {
  const [component, part] = surface.split("/");
  // A kit that builds on a popup stamps its own name on it and leaves the popup's kind.
  const isComponent = `:is([data-control-ui="${component}"], [data-popup-kind="${component}"])`;
  return page.locator(`[data-control-family="popup"][data-slot="${part}"]${isComponent}:visible`).last();
}

export async function openSurface(page: Page, target: PortalledSurface): Promise<Locator> {
  const surface = openedSurface(page, target);
  await target.open(page);
  await expect(surface, `${describeSurface(target)} did not open`).toBeVisible();
  return surface;
}

const pressEscape = (page: Page) => page.keyboard.press("Escape");

/** One surface can sit on another, as a submenu does on its menu, so this closes them until none is left. */
async function closeSurfaces(page: Page, target: PortalledSurface) {
  const { close = pressEscape } = target;
  const openSurfaces = page.locator('[data-base-ui-portal] [data-control-family="popup"]:visible');
  await page.mouse.move(0, 0);
  await expect(
    async () => {
      if ((await openSurfaces.count()) > 0) await close(page);
      await expect(openSurfaces).toHaveCount(0, { timeout: 1000 });
    },
    `${describeSurface(target)} did not close`,
  ).toPass({ timeout: 15_000 });
}

/** A popup that follows its content, as the navigation menu's does, resizes over a few frames once the skin changes that content. */
async function waitForSteadySize(surface: Locator) {
  let previous = "";
  await expect
    .poll(async () => {
      const reading = await surface.evaluate((element) => {
        const { width, height } = element.getBoundingClientRect();
        return [width, height, element.scrollWidth, element.scrollHeight].join();
      });
      const isSteady = reading === previous;
      previous = reading;
      return isSteady;
    })
    .toBe(true);
}

/**
 * The page takes the skin before the surface opens, so that the change cannot move the trigger from under the pointer. The
 * surface then mounts in the skin the provider still holds, which is why the skin is applied again once it is open.
 */
export async function openSurfaceIn(page: Page, target: PortalledSurface, skin: string, mode: Mode): Promise<Locator> {
  await closeSurfaces(page, target);
  await applyTheme(page, skin, mode);
  const surface = await openSurface(page, target);
  await applyTheme(page, skin, mode);
  await expect(surface, `${describeSurface(target)} did not stay open in ${skin}`).toBeVisible();
  await waitForSteadySize(surface);
  return surface;
}
