import { expect, type Page, test } from "@playwright/test";
import { serveFixture } from "./fixtures/serve-fixture";

const open = (page: Page, name: string) => serveFixture(page, "layout-behavior", { skin: "refined", search: `?case=${name}` });

const box = async (page: Page, selector: string) => {
  const bounds = await page.locator(selector).boundingBox();
  if (!bounds) throw new Error(`${selector} is not laid out`);
  return bounds;
};

test.describe("dockable panel", () => {
  test.use({ viewport: { width: 1200, height: 800 } });
  const panel = '[data-control-ui="dockable-panel"][data-slot="root"]';

  test("closing it from outside while focus is inside gives focus back and drops the drag", async ({ page }) => {
    await open(page, "dockable");
    const opener = page.getByRole("button", { name: "Open panel" });
    await opener.click();
    const handle = page.getByRole("button", { name: "Drag panel Inspector" });
    await handle.focus();
    const title = await box(page, `${panel} [data-slot="title"]`);
    await page.mouse.move(title.x + 10, title.y + 5);
    await page.mouse.down();
    await page.mouse.move(title.x - 200, title.y + 60, { steps: 4 });
    await expect(page.locator(panel)).toHaveAttribute("data-dragging", "true");
    await page.keyboard.press("F2");
    await expect(page.locator(panel)).toHaveCount(0);
    await expect(opener).toBeFocused();
    await page.mouse.up();

    await opener.click();
    await expect(page.locator(panel)).toBeVisible();
    await expect(page.locator(panel)).not.toHaveAttribute("data-dragging");
    await expect(page.locator('[data-slot="drop-zone"]')).toHaveCount(0);
    await expect(page.getByLabel("Placements")).toHaveText("");
  });

  test("a render of the app during a drag, with a new ref, leaves the drag going", async ({ page }) => {
    await open(page, "dockable");
    await page.getByRole("button", { name: "Open panel" }).click();
    const title = await box(page, `${panel} [data-slot="title"]`);
    await page.mouse.move(title.x + 10, title.y + 5);
    await page.mouse.down();
    await page.mouse.move(title.x - 100, title.y + 60, { steps: 3 });
    await page.keyboard.press("F4");
    await expect(page.getByLabel("App renders")).toHaveText("1");
    await expect(page.locator(panel)).toHaveAttribute("data-dragging", "true");
    await page.mouse.move(title.x - 500, title.y + 60, { steps: 3 });
    await page.mouse.up();
    await expect(page.locator(panel)).toHaveAttribute("data-placement", "left");
  });

  test("drags from the consumer's own position and size, and reports only a changed side", async ({ page }) => {
    await open(page, "dockable");
    await page.getByRole("button", { name: "Open panel" }).click();
    const docked = await box(page, panel);
    const title = await box(page, `${panel} [data-slot="title"]`);
    await page.mouse.move(title.x + 10, title.y + 5);
    await page.mouse.down();
    await page.mouse.move(title.x + 9, title.y + 5);
    const dragged = await box(page, panel);
    expect(Math.abs(dragged.y - docked.y)).toBeLessThan(0.5);
    const [left, right] = await Promise.all([
      box(page, '[data-slot="drop-zone"][data-side="left"]'),
      box(page, '[data-slot="drop-zone"][data-side="right"]'),
    ]);
    expect(right.width).toBeCloseTo(docked.width, 0);
    expect(left.width).toBeCloseTo(docked.width, 0);
    expect(Math.abs(right.y - docked.y)).toBeLessThan(0.5);
    expect(Math.abs(right.x - docked.x)).toBeLessThan(0.5);
    await page.mouse.up();
    await expect(page.getByLabel("Placements")).toHaveText("");

    await page.getByRole("button", { name: "Drag panel Inspector" }).evaluate((button: HTMLButtonElement) => button.click());
    await expect(page.locator(panel)).toHaveAttribute("data-placement", "left");
    await expect(page.getByLabel("Placements")).toHaveText("left");
    await page.getByRole("button", { name: "Read ref" }).click();
    await expect(page.getByLabel("Ref events")).toHaveText(/^attach(,cleanup,attach)*$/);
  });
});

test("a panel keeps a hairline border in a skin whose border colour is already translucent", async ({ page }) => {
  await open(page, "dockable");
  await page.evaluate(() => document.documentElement.classList.add("dark"));
  await page.getByRole("button", { name: "Open panel" }).click();
  const alphas = await page.locator('[data-control-ui="dockable-panel"][data-slot="root"]').evaluate((panel) => {
    const alphaOf = (color: string) => Number(color.match(/\/ ([\d.]+)/)?.[1] ?? 1);
    const probe = panel.appendChild(document.createElement("span"));
    probe.style.color = "var(--border)";
    return { panel: alphaOf(getComputedStyle(panel).borderTopColor), border: alphaOf(getComputedStyle(probe).color) };
  });
  expect(alphas.border).toBeLessThan(1);
  expect(alphas.panel).toBeLessThanOrEqual(alphas.border);
});

test("a flow's dots can follow its snap grid", async ({ page }) => {
  await open(page, "flow");
  await expect(page.locator(".react-flow__background pattern")).toHaveAttribute("width", "16");
});

test("consumer refs stay attached across renders and are detached through the cleanup they return", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await open(page, "refs");
  await page.getByRole("button", { name: "Render 1" }).click();
  const events = page.getByLabel("Ref events");
  await expect(events).toHaveText(/rendered/);
  const reattached = (await events.textContent())?.split(",") ?? [];
  expect(reattached).toEqual(expect.arrayContaining(["-inline panel", "+inline panel"]));
  expect(reattached.filter((event) => ["+viewport", "+group", "+panel", "+handle", "+tab", "+item"].includes(event))).toEqual([]);
  await page.getByRole("button", { name: "Unmount" }).click();
  await expect(events).toHaveText("-group,-handle,-inline panel,-item,-label,-panel,-tab,-tab-panel,-viewport");
  expect(errors).toEqual([]);
});

test("an avatar group's ring knobs reach its avatars, and one avatar can still differ", async ({ page }) => {
  await open(page, "avatar");
  const avatars = page.getByRole("group", { name: "Contributors" }).locator('[data-slot="root"]');
  await expect(avatars.nth(0)).toHaveCSS("box-shadow", "oklch(0.5 0.1 20) 0px 0px 0px 5px");
  await expect(avatars.nth(1)).toHaveCSS("box-shadow", "oklch(0.5 0.1 20) 0px 0px 0px 1px");
});

test("knobs set on the tabs and pagination roots reach the variants that restyle their list or link", async ({ page }) => {
  await open(page, "root-knobs");
  const files = page.getByRole("tablist", { name: "Files" });
  await expect(files).toHaveCSS("background-color", "oklch(0.9 0.05 20)");
  await expect(files).toHaveCSS("box-shadow", "oklch(0.5 0.1 20) 0px 0px 0px 3px");
  await expect(page.getByRole("tab", { name: "one.ts" })).toHaveCSS("color", "oklch(0.4 0.1 20)");
  await expect(page.getByRole("tab", { name: "one.ts" })).toHaveCSS("height", "50px");
  await expect(page.getByRole("tab", { name: "Compact" })).toHaveCSS("font-size", "9px");
  await expect(page.getByRole("link", { name: "1", exact: true })).toHaveCSS("color", "oklch(0.4 0.1 20)");
});

test("a narrow pagination hides the words beside its arrows to stay on one row, and still names both links", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 600 });
  await open(page, "pagination");
  const older = page.getByRole("link", { name: "Older posts" });
  const previous = page.getByRole("link", { name: "Previous" });
  const rowOf = async (link: typeof older) => (await link.boundingBox())?.y;
  expect(await rowOf(older)).toBe(await rowOf(previous));
  await expect(older.getByText("Older posts")).toHaveCSS("width", "1px");
  await page.setViewportSize({ width: 900, height: 600 });
  await expect(older.getByText("Older posts")).not.toHaveCSS("width", "1px");
  expect(await rowOf(older)).toBe(await rowOf(previous));
});

test("a combobox with a leading addon matches the plain one in text weight and in the place of its trigger", async ({ page }) => {
  await open(page, "field-siblings");
  const plain = page.getByRole("combobox", { name: "Plain" });
  const grouped = page.getByRole("combobox", { name: "With addon" });
  const weight = await plain.evaluate((input) => getComputedStyle(input).fontWeight);
  await expect(grouped).toHaveCSS("font-weight", weight);
  const [plainTrigger, groupTrigger] = await page.locator('[data-field-kind="combobox"][data-slot="trigger"]').all();
  const endOf = async (locator: typeof plain) => {
    const bounds = await locator.boundingBox();
    if (!bounds) throw new Error("The combobox part is not laid out");
    return bounds.x + bounds.width;
  };
  const plainInset = (await endOf(plain)) - (await endOf(plainTrigger));
  const groupInset = (await endOf(page.getByTestId("group"))) - (await endOf(groupTrigger));
  expect(groupInset).toBeCloseTo(plainInset, 0);
});

test("a timeline nested in the last item keeps its own separators and state colours", async ({ page }) => {
  await open(page, "timeline");
  await expect(page.getByTestId("last-separator")).toBeHidden();
  await expect(page.getByTestId("nested-separator")).toHaveCSS("display", "block");
  await expect(page.getByTestId("nested-last-separator")).toBeHidden();
  const color = (id: string) => page.getByTestId(id).evaluate((node) => getComputedStyle(node).color);
  const failed = await color("failed");
  expect(await color("nested-passed")).not.toBe(failed);
  expect(await color("nested-neutral")).not.toBe(failed);
});

test("a step trigger is named by the text it shows unless the consumer names it", async ({ page }) => {
  await open(page, "stepper");
  await expect(page.getByRole("button", { name: "Step 1, current Details Name the project.", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Invite people", exact: true })).toBeVisible();
});

test("a table of contents follows encoded, path-prefixed and literally escaped fragments", async ({ page }) => {
  await open(page, "table-of-contents");
  for (const label of ["日本語", "100%25", "café"]) {
    await page.locator("section").filter({ hasText: label }).scrollIntoViewIfNeeded();
    await page
      .locator("section")
      .filter({ hasText: label })
      .evaluate((section) => section.scrollIntoView());
    await expect(page.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "location");
  }
});

test("a table of contents keeps following its sections when another container starts scrolling them", async ({ page }) => {
  await open(page, "table-of-contents");
  const lastLink = page.getByRole("link", { name: "100%25", exact: true });
  await expect(page.getByRole("link", { name: "café", exact: true })).toHaveAttribute("data-active", "true");
  await expect(lastLink).not.toHaveAttribute("data-active");

  const moveScrolling = page.getByRole("button", { name: "Move scrolling" });
  await moveScrolling.click();
  await expect(lastLink).toHaveAttribute("data-active", "true");
  await moveScrolling.click();
  await expect(lastLink).not.toHaveAttribute("data-active");
});

test("swapping text keeps its full width inside a surface that is scaled down", async ({ page }) => {
  await open(page, "swap");
  await page.getByRole("button", { name: "Open" }).click();
  const label = page.locator('[data-control-ui="swap"][data-slot="label"]');
  await expect(label).toHaveText("Follow this conversation");
  await expect.poll(() => label.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(0);
});

test.describe("on touch", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } });

  test("an overlay scrollbar shows while scrolling and otherwise neither covers nor catches anything", async ({ page }) => {
    await open(page, "scroll");
    const scrollbar = page.locator('[data-slot="scrollbar"][data-orientation="vertical"]');
    await expect(scrollbar).toHaveCSS("opacity", "0");
    await expect(scrollbar).toHaveCSS("pointer-events", "none");
    const viewport = page.getByRole("region", { name: "Log" });
    const bounds = await viewport.boundingBox();
    if (!bounds) throw new Error("The scroll area is not laid out");
    const finger = { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
    const session = await page.context().newCDPSession(page);
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [finger] });
    for (let distance = 10; distance <= 80; distance += 10) {
      await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ ...finger, y: finger.y - distance }] });
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }
    await expect(scrollbar).toHaveAttribute("data-scrolling", "");
    await expect(scrollbar).toHaveCSS("pointer-events", "auto");
    await expect(scrollbar).not.toHaveCSS("opacity", "0");
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    expect(await viewport.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
    await expect(scrollbar).toHaveCSS("opacity", "0");
  });
});

test("moving through a tree leaves the rows it does not touch alone", async ({ page }) => {
  await open(page, "tree");
  const row = (index: number) => page.getByRole("treeitem", { name: `file-${index}`, exact: true });
  await expect(row(0)).toHaveAttribute("tabindex", "0");
  await row(0).focus();
  const renders = page.getByLabel("Row renders");
  await page.keyboard.press("ArrowDown");
  const before = Number(await renders.textContent());
  for (let press = 0; press < 5; press++) await page.keyboard.press("ArrowDown");
  await expect(row(6)).toBeFocused();
  await expect(row(6)).toHaveAttribute("tabindex", "0");
  await expect(page.locator('[role="treeitem"][tabindex="0"]')).toHaveCount(1);
  const rowsLeftAndReached = 2 * 5;
  expect(Number(await renders.textContent())).toBeLessThanOrEqual(before + rowsLeftAndReached);
});

test("double-clicking a search result opens it, and a single click only shows it", async ({ page }) => {
  await open(page, "explorer");
  const search = page.getByRole("searchbox", { name: "Search files" });
  await search.fill("readme");
  await page.getByRole("option", { name: /readme/ }).dblclick();
  await expect(page.getByLabel("Opened")).toHaveText("docs/readme");
  await expect(page.getByRole("option", { name: "readme.md" })).toHaveAttribute("aria-selected", "true");

  await search.fill("guide");
  await page.getByRole("option", { name: /guide/ }).click();
  await expect(page.getByRole("option", { name: "guide.md" })).toHaveAttribute("aria-selected", "true");
  await page.waitForTimeout(600);
  await page.getByRole("option", { name: "other.md" }).click();
  await expect(page.getByRole("option", { name: "other.md" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByLabel("Opened")).toHaveText("docs/readme");
});

for (const direction of ["ltr", "rtl"] as const) {
  test(`an indeterminate progress bar crosses its whole track without layout in ${direction}`, async ({ page }) => {
    await serveFixture(page, "layout-behavior", { skin: "refined", search: `?case=progress&dir=${direction}` });
    const edges = await page.locator('[data-range-kind="progress"][data-slot="indicator"]').evaluate((indicator) => {
      const [animation] = indicator.getAnimations();
      const track = indicator.parentElement?.getBoundingClientRect();
      const effect = animation?.effect;
      if (!(track && effect instanceof KeyframeEffect)) throw new Error("The indicator is not animated");
      const duration = Number(effect.getTiming().duration);
      animation.pause();
      const at = (time: number) => {
        animation.currentTime = time;
        const { left, right } = indicator.getBoundingClientRect();
        return { left: Math.round(left - track.left), right: Math.round(right - track.left) };
      };
      const animated = effect.getKeyframes().flatMap((frame) => Object.keys(frame));
      return { width: Math.round(track.width), start: at(0), end: at(duration - 0.01), animated: [...new Set(animated)] };
    });
    expect(edges.animated).toContain("translate");
    expect(edges.animated).not.toContain("marginInlineStart");
    const [before, after] = direction === "ltr" ? [edges.start, edges.end] : [edges.end, edges.start];
    expect(before.right).toBe(0);
    expect(after.left).toBe(edges.width);
  });
}

test("the clear button and the toggle's check take the knobs set on their control", async ({ page }) => {
  await open(page, "control-knobs");
  const clear = page.getByRole("button", { name: "Clear city" });
  await expect(clear).toHaveCSS("background-color", "oklch(0.8 0.1 150)");
  await expect(clear).toHaveCSS("color", "oklch(0.3 0.1 150)");
  await expect(clear).toHaveCSS("box-shadow", "oklch(0.5 0.1 150) 0px 0px 0px 2px");
  await expect(page.locator('[data-slot="check"] svg')).toHaveCSS("inline-size", "24px");
});
