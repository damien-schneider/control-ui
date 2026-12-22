import { chromium, expect, type Page, test, webkit } from "@playwright/test";
import { serveFixture } from "./fixtures/serve-fixture";

const viewport = { width: 1400, height: 900 };
const fixture = { skin: "refined", search: "?paragraphs=400" };
const STEP_PX = 8;
const FRAME_BUDGET_OVER_REPAINT_MS = 40;

async function railCenter(page: Page) {
  await expect(page.getByRole("treeitem")).toHaveCount(1040);
  const box = await page.getByRole("separator", { name: /Resize sidebar/ }).boundingBox();
  if (!box) throw new Error("Sidebar rail is missing");
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

const nextFrame = (page: Page) => page.evaluate(() => new Promise(requestAnimationFrame));

async function dragRail(
  page: Page,
  { x, y }: { x: number; y: number },
  steps: number,
  whileDragging: (move: () => Promise<void>) => Promise<void> = (move) => move(),
  stepPx = STEP_PX,
) {
  await page.mouse.move(x, y);
  await nextFrame(page);
  await page.mouse.down();
  await nextFrame(page);
  await whileDragging(async () => {
    for (let step = 1; step <= steps; step++) {
      await page.mouse.move(x + step * stepPx, y);
      await nextFrame(page);
    }
  });
  await page.mouse.up();
  await nextFrame(page);
}

const median = (values: number[]) => values.toSorted((left, right) => left - right)[Math.floor(values.length / 2)] ?? 0;

async function frameTimes(page: Page, act: () => Promise<void>) {
  const recording = await page.evaluateHandle(() => {
    const frames: number[] = [];
    let request = 0;
    let last = performance.now();
    const tick = (now: number) => {
      frames.push(now - last);
      last = now;
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return {
      stop() {
        cancelAnimationFrame(request);
        return frames;
      },
    };
  });
  await act();
  return recording.evaluate(({ stop }) => stop());
}

test("dragging the sidebar rail beside a long tree restyles only the sidebar frame on each move", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport });
    await serveFixture(page, "sidebar-tree", fixture);
    const rail = await railCenter(page);
    const session = await page.context().newCDPSession(page);
    await session.send("Performance.enable", { timeDomain: "threadTicks" });
    const styleSeconds = async () => {
      const { metrics } = await session.send("Performance.getMetrics");
      const entry = metrics.find((candidate) => candidate.name === "RecalcStyleDuration");
      if (!entry) throw new Error("Chromium metric RecalcStyleDuration is unavailable");
      return entry.value;
    };
    let style = 0;
    await dragRail(page, rail, 12, async (move) => {
      const before = await styleSeconds();
      await move();
      style = ((await styleSeconds()) - before) * 1000;
    });

    await test.info().attach("sidebar-drag-style-cost", { body: JSON.stringify({ style }), contentType: "application/json" });
    expect(style, "Rail drag frames restyled the tree or the document").toBeLessThan(40);
  } finally {
    await browser.close();
  }
});

test("the sidebar rail drags at frame rate beside a long tree in WebKit, the engine Tauri apps ship", async () => {
  const browser = await webkit.launch();
  try {
    const page = await browser.newPage({ viewport });
    await serveFixture(page, "sidebar-tree", fixture);
    await railCenter(page);
    const longestFramePerDrag: number[] = [];
    const repaint = await frameTimes(page, async () => {
      await page.getByRole("article").evaluate(async (article) => {
        for (let frame = 0; frame < 12; frame++) {
          article.style.color = frame % 2 ? "red" : "";
          await new Promise(requestAnimationFrame);
        }
        article.style.color = "";
      });
    });
    for (const direction of [1, -1, 1]) {
      const rail = await railCenter(page);
      const frames = await frameTimes(page, async () => {
        await dragRail(page, rail, 12, undefined, direction * STEP_PX);
        await page.waitForTimeout(200);
      });
      longestFramePerDrag.push(Math.max(...frames));
    }
    const longestFrameInEveryDrag = Math.min(...longestFramePerDrag);
    const overRepaint = longestFrameInEveryDrag - median(repaint);

    await test
      .info()
      .attach("webkit-sidebar-drag-frames", { body: JSON.stringify({ longestFramePerDrag, repaint }), contentType: "application/json" });
    expect(overRepaint, "Every drag had a frame that stalled while the tree restyled").toBeLessThan(FRAME_BUDGET_OVER_REPAINT_MS);
  } finally {
    await browser.close();
  }
});

for (const engine of [chromium, webkit]) {
  test(`the sidebar animates again once a rail drag lets go in ${engine.name()}`, async () => {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ viewport });
      await serveFixture(page, "sidebar-tree", { skin: "refined", search: "?paragraphs=20" });
      const container = page.locator('[data-control-family="sidebar"][data-slot="container"]');
      const duration = () => container.evaluate((node) => getComputedStyle(node).transitionDuration);
      const resting = await duration();
      expect(resting).not.toMatch(/^0s/);
      await dragRail(page, await railCenter(page), 2, async (move) => {
        await move();
        expect(await duration()).toMatch(/^0s/);
      });
      await expect.poll(duration).toBe(resting);
    } finally {
      await browser.close();
    }
  });
}

for (const engine of [chromium, webkit]) {
  test(`resizing from the keyboard moves the sidebar at once, and leaving the rail lets it animate again in ${engine.name()}`, async () => {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ viewport });
      await serveFixture(page, "sidebar-tree", { skin: "refined", search: "?paragraphs=20" });
      const parts = page.locator('[data-control-family="sidebar"]:is([data-slot="gap"], [data-slot="container"], [data-slot="inner"])');
      const durations = () => parts.evaluateAll((elements) => elements.map((element) => getComputedStyle(element).transitionDuration));
      const width = () => parts.first().evaluate((gap) => gap.getBoundingClientRect().width);
      const resting = await durations();
      expect(resting).toHaveLength(3);
      for (const duration of resting) expect(duration).not.toMatch(/^0s/);

      const rail = page.getByRole("separator", { name: /Resize sidebar/ });
      const before = await width();
      await rail.focus();
      await page.keyboard.press("ArrowRight");
      expect(await width()).toBe(before + 10);
      expect(await durations()).toEqual(["0s", "0s", "0s"]);

      await rail.blur();
      expect(await durations()).toEqual(resting);
    } finally {
      await browser.close();
    }
  });
}

for (const engine of [chromium, webkit]) {
  test(`only the branches that show follow a rail drag until it ends in ${engine.name()}`, async () => {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ viewport });
      await serveFixture(page, "sidebar-tree", { skin: "refined", search: "?paragraphs=20" });
      const branch = '[data-control-family="tree"][data-slot="item-content"]';
      const branches = page.locator(branch);
      const read = async () => ({
        shown: await branches.first().evaluate((element) => element.getBoundingClientRect().width),
        offscreen: await branches.last().evaluate((element) => element.getBoundingClientRect().width),
        height: await page.getByRole("tree").evaluate((tree) => tree.scrollHeight),
        sidewaysScroll: await branches.last().evaluate((element) => {
          const scroller = element.closest("[data-scroll-area-viewport]");
          return scroller ? scroller.scrollWidth - scroller.clientWidth : undefined;
        }),
      });
      const { x, y } = await railCenter(page);
      const resting = await read();
      expect(resting.offscreen).toBe(resting.shown);

      const drag = async (distance: number) => {
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(x + distance / 2, y);
        await page.mouse.move(x + distance, y);
      };

      await drag(-24);
      await expect.poll(async () => (await read()).shown).toBe(resting.shown - 24);
      expect(await read()).toEqual({ ...resting, shown: resting.shown - 24 });
      await page.keyboard.press("Escape");
      await expect.poll(read).toEqual(resting);
      await page.mouse.move(x, y);
      await page.mouse.up();
      await expect(page.getByRole("separator", { name: /Resize sidebar/ })).not.toHaveAttribute("aria-valuetext", "collapsed");

      await drag(80);
      await expect.poll(async () => (await read()).shown).toBe(resting.shown + 80);
      expect((await read()).offscreen).toBe(resting.offscreen);
      await branches.nth(20).evaluate((element) => element.scrollIntoView());
      await expect.poll(async () => (await read()).offscreen).toBe(resting.shown + 80);
      await page.mouse.up();
      await expect.poll(read).toEqual({ ...resting, shown: resting.shown + 80, offscreen: resting.shown + 80 });

      await page.mouse.move(x + 80, y);
      await page.mouse.down();
      await page.mouse.move(x + 40, y);
      await page.mouse.move(x, y);
      await page.mouse.up();
      await page.mouse.down();
      await page.mouse.move(x + 20, y);
      await page.mouse.move(x + 40, y);
      await page.mouse.up();
      await expect.poll(read).toEqual({ ...resting, shown: resting.shown + 40, offscreen: resting.shown + 40 });
      await expect(page.locator(`${branch}[style*="inline-size"]`)).toHaveCount(0);
    } finally {
      await browser.close();
    }
  });
}
