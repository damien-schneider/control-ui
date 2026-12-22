import { expect, type Locator, type Page, test } from "@playwright/test";
import { dropCornerShape, pinSkin } from "./browser-test-helpers";

const cut = 9;

/** The darkest pixel within two pixels of a point, from 0 to 255. */
async function darkestNear(control: Locator, points: Record<string, { x: number; y: number }>) {
  const screenshot = await control.screenshot({ animations: "disabled" });
  return control.evaluate(
    async (_, { source, places }) => {
      const image = new Image();
      image.src = source;
      await image.decode();
      const { width, height } = image;
      const pixels = Object.assign(document.createElement("canvas"), { width, height }).getContext("2d");
      if (!pixels) throw new Error("no 2d context");
      pixels.drawImage(image, 0, 0);
      const darkest = ({ x, y }: { x: number; y: number }) => {
        const { data } = pixels.getImageData((x < 0 ? width + x : x) - 2, (y < 0 ? height + y : y) - 2, 5, 5);
        return Math.min(...Array.from({ length: 25 }, (__, index) => data[index * 4] ?? 255));
      };
      return Object.fromEntries(Object.entries(places).map(([name, point]) => [name, darkest(point)]));
    },
    { source: `data:image/png;base64,${screenshot.toString("base64")}`, places: points },
  );
}

test.beforeEach(async ({ page }) => {
  await pinSkin(page, "rig");
});

async function expectRimAlongCuts(control: Locator) {
  await expect(control).toBeVisible();
  const { side, topRight, bottomLeft } = await darkestNear(control, {
    side: { x: 40, y: 2 },
    topRight: { x: -cut / 2 - 0.5, y: cut / 2 - 0.5 },
    bottomLeft: { x: cut / 2 - 0.5, y: -cut / 2 - 0.5 },
  });
  expect(side).toBeLessThan(180);
  expect(topRight).toBeLessThan(200);
  expect(bottomLeft).toBeLessThan(200);
}

/** Whether the control reaches into its top right and bottom left corners: a cut one lets the pointer through. */
function filledCorners(control: Locator) {
  return control.evaluate((element) => {
    element.scrollIntoView({ block: "center" });
    const { left, right, top, bottom } = element.getBoundingClientRect();
    const reaches = (x: number, y: number) => element.contains(document.elementFromPoint(x, y));
    return { topRight: reaches(right - 2.5, top + 2.5), bottomLeft: reaches(left + 2.5, bottom - 2.5) };
  });
}

test("a rim follows the corners that Rig cuts", async ({ page }) => {
  await page.goto("/components/input");
  await expectRimAlongCuts(page.getByRole("tabpanel", { name: "Preview" }).getByRole("textbox").first());
});

test("a rim still follows the corners that Rig cuts without corner-shape", async ({ page }) => {
  await dropCornerShape(page);
  await page.goto("/components/input");
  await expectRimAlongCuts(page.getByRole("tabpanel", { name: "Preview" }).getByRole("textbox").first());
  await page.goto("/components/button");
  await expectRimAlongCuts(page.getByRole("tabpanel", { name: "Preview" }).getByRole("button", { name: "Surface", exact: true }));
});

async function expectJoinedCorners(page: Page, direction: "ltr" | "rtl") {
  await page.goto("/components/button-group");
  await page.locator("html").evaluate((html, dir) => html.setAttribute("dir", dir), direction);
  const expectFilled = (name: string, corners: { topRight: boolean; bottomLeft: boolean }) =>
    expect.poll(() => filledCorners(page.getByRole("button", { name, exact: true })), name).toEqual(corners);
  const [leftmost, rightmost] = direction === "ltr" ? ["Left", "Right"] : ["Right", "Left"];
  await expectFilled(leftmost, { topRight: true, bottomLeft: false });
  await expectFilled("Center", { topRight: true, bottomLeft: true });
  await expectFilled(rightmost, { topRight: false, bottomLeft: true });
  await expectFilled("Open", { topRight: false, bottomLeft: true });
  await expectFilled("Open in new window", { topRight: true, bottomLeft: false });
}

for (const direction of ["ltr", "rtl"] as const) {
  test(`a joined ${direction} group cuts its own corners and not the ones its segments share`, async ({ page }) => {
    await expectJoinedCorners(page, direction);
  });

  test(`a joined ${direction} group cuts only its own corners without corner-shape`, async ({ page }) => {
    await dropCornerShape(page);
    await expectJoinedCorners(page, direction);
  });
}

test("a control rounded like a pill in other skins keeps its fill in Rig", async ({ page }) => {
  await page.goto("/kits/chat-composer-attachment");
  const remove = page.getByRole("button", { name: /^Remove / }).first();
  await expect(remove).toBeVisible();
  await expect(remove).toHaveCSS("border-top-right-radius", `${cut}px`);
  await expect(remove).toHaveCSS("border-bottom-left-radius", `${cut}px`);
});
