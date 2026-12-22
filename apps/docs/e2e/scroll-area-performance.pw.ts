import { expect, type Locator, type Page, test, webkit } from "@playwright/test";
import { serveFixture } from "./fixtures/serve-fixture";

test.use({ trace: "off", viewport: { width: 1200, height: 900 } });

async function styleCost(page: Page, action: () => Promise<unknown>) {
  const session = await page.context().newCDPSession(page);
  await session.send("Performance.enable", { timeDomain: "threadTicks" });
  const styleSeconds = async () => {
    const { metrics } = await session.send("Performance.getMetrics");
    const entry = metrics.find((candidate) => candidate.name === "RecalcStyleDuration");
    if (!entry) throw new Error("Chromium metric RecalcStyleDuration is unavailable");
    return entry.value;
  };
  try {
    const before = await styleSeconds();
    await action();
    await page.evaluate(async () => {
      for (let frame = 0; frame < 3; frame++) await new Promise(requestAnimationFrame);
    });
    return ((await styleSeconds()) - before) * 1000;
  } finally {
    await session.detach();
  }
}

for (const skin of ["none", "refined"]) {
  test(`a long sidebar tree crosses its scroll edges without restyling every row with ${skin}`, async ({ page }) => {
    await serveFixture(page, "sidebar-tree", { skin });
    const viewport = page.locator("[data-scroll-area-viewport]").first();
    await expect(page.getByRole("treeitem")).toHaveCount(1040);
    const box = await viewport.boundingBox();
    if (!box) throw new Error("Sidebar viewport is missing");
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);

    const leavingTop = await styleCost(page, () => page.mouse.wheel(0, 120));
    await expect(viewport).toHaveAttribute("data-overflow-y-start", "");

    await viewport.evaluate((element) => {
      element.scrollTop = element.scrollHeight - element.clientHeight - 60;
    });
    await expect(viewport).toHaveAttribute("data-overflow-y-end", "");
    const reachingBottom = await styleCost(page, () => page.mouse.wheel(0, 120));
    await expect(viewport).not.toHaveAttribute("data-overflow-y-end");

    await test.info().attach("scroll-edge-style-cost", {
      body: JSON.stringify({ skin, leavingTop, reachingBottom }),
      contentType: "application/json",
    });
    expect(leavingTop, "Leaving the top edge restyles the whole scrolled tree").toBeLessThan(25);
    expect(reachingBottom, "Reaching the bottom edge restyles the whole scrolled tree").toBeLessThan(25);
  });
}

/** Resolves once the page has painted a few frames without delay. */
function waitForQuietFrames(page: Page) {
  return page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        let last = performance.now();
        let quiet = 0;
        const tick = (now: number) => {
          quiet = now - last < 34 ? quiet + 1 : 0;
          last = now;
          if (quiet === 5) resolve();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
}

async function longestFrameWhileScrolling(page: Page, steps: number) {
  await waitForQuietFrames(page);
  const longest = await page.evaluateHandle(() => {
    const reading = { milliseconds: 0 };
    let last = performance.now();
    const tick = (now: number) => {
      reading.milliseconds = Math.max(reading.milliseconds, now - last);
      last = now;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return reading;
  });
  for (let step = 0; step < steps; step++) {
    await page.mouse.wheel(0, 80);
    await page.waitForTimeout(16);
  }
  await page.waitForTimeout(300);
  return longest.evaluate(({ milliseconds }) => milliseconds);
}

test("a long sidebar tree scrolls at frame rate in WebKit, the engine Tauri apps ship", async () => {
  const browser = await webkit.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await serveFixture(page, "sidebar-tree", { skin: "refined" });
    await expect(page.getByRole("treeitem")).toHaveCount(1040);
    const viewport = page.locator("[data-scroll-area-viewport]").first();
    const box = await viewport.boundingBox();
    if (!box) throw new Error("Sidebar viewport is missing");
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);

    // Leaving the top edge brings in the fade, and WebKit repaints every row under a mask that changes.
    const departures: number[] = [];
    for (let attempt = 0; attempt < 3; attempt++) {
      await viewport.evaluate((element) => element.scrollTo(0, 0));
      departures.push(await longestFrameWhileScrolling(page, 1));
    }
    const laterSteps = await longestFrameWhileScrolling(page, 20);

    await test.info().attach("webkit-scroll-frames", { body: JSON.stringify({ departures, laterSteps }), contentType: "application/json" });
    expect(Math.min(...departures), "Every departure from the top edge stalled while the fade came in").toBeLessThan(100);
    expect(laterSteps, "A scroll frame stalled while every row restyled").toBeLessThan(100);
  } finally {
    await browser.close();
  }
});

/** The middle frame of slow scrolls off the top edge, one pixel at a time, where a fade grows on every one. */
function frameWhileLeavingTheEdge(viewport: Locator) {
  return viewport.evaluate(async (element) => {
    const nextFrame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve));
    const frames: number[] = [];
    for (let run = 0; run < 4; run++) {
      element.scrollTop = 0;
      for (let settle = 0; settle < 20; settle++) await nextFrame();
      let last = await nextFrame();
      for (let distance = 1; distance <= 24; distance++) {
        element.scrollTop = distance;
        const now = await nextFrame();
        frames.push(now - last);
        last = now;
      }
    }
    return frames.sort((a, b) => a - b)[frames.length / 2] ?? Number.POSITIVE_INFINITY;
  });
}

test("a fade that grows costs about as much as plain scrolling in WebKit, the engine Tauri apps ship", async () => {
  const browser = await webkit.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await serveFixture(page, "sidebar-tree", { skin: "refined" });
    await expect(page.getByRole("treeitem")).toHaveCount(1040);
    const viewport = page.locator("[data-scroll-area-viewport]").first();
    const withFade = await frameWhileLeavingTheEdge(viewport);
    await page.addStyleTag({ content: "* { mask-image: none !important; }" });
    const withoutFade = await frameWhileLeavingTheEdge(viewport);

    await test.info().attach("webkit-fade-frames", { body: JSON.stringify({ withFade, withoutFade }), contentType: "application/json" });
    expect(withFade, "The rows were redrawn on each frame the fade grew").toBeLessThan(withoutFade * 2);
  } finally {
    await browser.close();
  }
});
