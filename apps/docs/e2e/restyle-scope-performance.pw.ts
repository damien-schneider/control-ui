import { chromium, expect, test, webkit } from "@playwright/test";
import { serveFixture } from "./fixtures/serve-fixture";

const fixture = { skin: "refined", search: "?paragraphs=200" };
/** Restyling the 1,040-row tree takes several times as long: over 150 ms in Chromium and over 1 s in WebKit. */
const BUDGET_MS = 80;
/** One control restyles this page in 14 ms when a rule makes WebKit look at all of it, so only several together stand out. */
const CONTROL_COPIES = 10;

for (const engine of [chromium, webkit]) {
  test(`adding or removing controls and moving focus beside a long tree does not restyle its rows in ${engine.name()}`, async () => {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      await serveFixture(page, "sidebar-tree", fixture);
      await expect(page.getByRole("treeitem")).toHaveCount(1040);

      const costs = await page.evaluate((copyCount) => {
        const row = document.querySelectorAll<HTMLElement>('[role="treeitem"]')[5];
        const rail = document.querySelector<HTMLElement>('[role="separator"]');
        const paragraph = document.querySelector("article p");
        if (!row || !rail || !paragraph) throw new Error("The fixture lost its tree, rail, or article");
        const restyle = () => getComputedStyle(row).color + getComputedStyle(paragraph).color;
        const fastest = (change: () => void, undo: () => void) => {
          const times = Array.from({ length: 5 }, () => {
            restyle();
            const start = performance.now();
            change();
            restyle();
            const time = performance.now() - start;
            undo();
            return time;
          });
          return Math.min(...times);
        };
        const labelOf = (element: Element) =>
          `${element.getAttribute("data-control-family") ?? element.tagName}/${element.getAttribute("data-slot")}`;
        const ancestorsOf = (element: Element): Element[] =>
          element.parentElement ? [element.parentElement, ...ancestorsOf(element.parentElement)] : [];

        const added = document.createElement("div");
        const inserts = [...new Set([...ancestorsOf(row), ...ancestorsOf(paragraph)])].flatMap((parent) => [
          {
            change: `append to ${labelOf(parent)}`,
            time: fastest(
              () => parent.append(added),
              () => added.remove(),
            ),
          },
          {
            change: `prepend to ${labelOf(parent)}`,
            time: fastest(
              () => parent.prepend(added),
              () => added.remove(),
            ),
          },
        ]);
        const controls = {
          "a disabled button": '<button type="button" disabled></button>',
          "a checked, disabled choice":
            '<span role="checkbox" data-control-family="choice" data-slot="root" data-checked data-disabled></span>',
          "a disabled row link": '<button type="button" data-control-family="table" data-slot="row-link" disabled></button>',
          "a selectable card": '<div><label data-control-family="field" data-variant="card"></label></div>',
          "rolling text": '<span data-control-family="swap" data-slot="root"></span>',
        };
        const mounts = Object.entries(controls).map(([control, markup]) => {
          const copies = Array.from({ length: copyCount }, () => {
            const wrapper = document.createElement("div");
            wrapper.innerHTML = markup;
            return wrapper;
          });
          return {
            change: `add ${copyCount} times ${control}`,
            time: fastest(
              () => {
                for (const copy of copies) {
                  rail.after(copy);
                  restyle();
                }
              },
              () => {
                for (const copy of copies) copy.remove();
              },
            ),
          };
        });

        row.focus();
        const focus = fastest(
          () => rail.focus({ preventScroll: true }),
          () => row.focus({ preventScroll: true }),
        );
        return [...inserts, ...mounts, { change: "move focus from a row to the rail", time: focus }];
      }, CONTROL_COPIES);

      await test.info().attach("restyle-costs", { body: JSON.stringify(costs, null, 2), contentType: "application/json" });
      expect(costs.length).toBeGreaterThan(20);
      expect(costs.filter(({ time }) => time > BUDGET_MS)).toEqual([]);
    } finally {
      await browser.close();
    }
  });
}
