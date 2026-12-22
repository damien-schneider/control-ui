import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { type Browser, chromium, type Page, type ViewportSize } from "@playwright/test";
import { contrastAnatomyModule } from "./contrast-anatomy/artifact-module";
import { harvestRoute, pageScroller, type RouteHarvest } from "./contrast-anatomy/harvest";
import type { ContrastAnatomyArtifact, ContrastProbe } from "./contrast-anatomy/model";
import {
  collectAnatomyAttributes,
  collectFillSelectors,
  collectKnobSources,
  collectPaintRules,
  collectPaints,
  knobHostSelectors,
} from "./contrast-anatomy/paint-map";
import { formatGeneratedTypeScript } from "./format-generated-typescript";
import { publicPayloadPath, publicPayloads } from "./public-payloads";

const checkOnly = process.argv.includes("--check");
const browserExecutable = process.argv.find((argument) => argument.startsWith("--browser-executable="))?.split("=")[1];
const requestedKnobPrefix = process.argv.find((argument) => argument.startsWith("--knob-prefix="))?.split("=")[1];
const removedRoute = process.argv.find((argument) => argument.startsWith("--removed-route="))?.split("=")[1];
const artifactPath = publicPayloadPath(publicPayloads.contrastAnatomy);
const modulePath = "app/(features)/theme-accessibility/generated-contrast-anatomy.ts";
const baseUrl = process.argv.find((argument) => argument.startsWith("--base-url="))?.split("=")[1] ?? "http://127.0.0.1:3000";

async function documentedRoutes(): Promise<string[]> {
  const sitemap = await fetch(`${baseUrl}/sitemap.xml`).then((response) => response.text());
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
}

async function openSurfaces(page: Page, harvest: () => Promise<unknown>) {
  const triggers = page.locator('main [data-slot="trigger"], main [aria-haspopup]');
  const total = Math.min(await triggers.count(), 6);
  const done = () => true;
  const skipped = () => false;
  for (let index = 0; index < total; index += 1) {
    const trigger = triggers.nth(index);
    if (!(await trigger.hover({ timeout: 1_000 }).then(done, skipped))) continue;
    await page.waitForTimeout(300);
    await harvest();
    if (await trigger.click({ timeout: 1_000 }).then(done, skipped)) {
      await page.waitForTimeout(300);
      await harvest();
      await page.keyboard.press("Escape");
    }
  }
}

async function scrollThrough(page: Page) {
  const scroller = await pageScroller(page);
  const { step, height } = await scroller.evaluate((element) => ({ step: element.clientHeight * 0.8, height: element.scrollHeight }));
  for (let offset = 0; offset < height; offset += step) {
    await scroller.evaluate((element, top) => element.scrollTo({ top, behavior: "instant" }), offset);
    await page.waitForTimeout(150);
  }
  await scroller.evaluate((element) => element.scrollTo({ top: 0, behavior: "instant" }));
}

const previewsLoaded = (page: Page) =>
  page
    .waitForFunction(() => !document.querySelector("[data-preview-loading]"), undefined, { timeout: 30_000 })
    .then(
      () => true,
      () => false,
    );

const rules = collectPaintRules();
const knobSources = collectKnobSources();
const input = {
  rules,
  paints: collectPaints(),
  knobHosts: Object.fromEntries(
    [...new Set(rules.flatMap((rule) => Object.values(rule.knobs)))].map((knob) => [knob, knobHostSelectors([knob], knobSources)]),
  ),
  anatomyAttributes: collectAnatomyAttributes(),
  fillSelectors: collectFillSelectors(),
};
const probes = new Map<string, { probe: ContrastProbe; order: number }>();
const unreproduced = new Set<string>();
const selected = (probe: Pick<ContrastProbe, "knobs" | "route">) =>
  removedRoute
    ? probe.route === removedRoute
    : !requestedKnobPrefix || Object.values(probe.knobs).some((knob) => knob.startsWith(requestedKnobPrefix));

const record = (route: string, order: number) => (harvested: RouteHarvest) => {
  for (const selector of harvested.unreproduced) unreproduced.add(selector);
  for (const probe of harvested.probes) {
    if (!selected({ ...probe, route })) continue;
    const key = JSON.stringify([probe.knobs, probe.anatomy]);
    const known = probes.get(key);
    const rendersText = probe.rendersText || (known?.probe.rendersText ?? false);
    const state = probe.state && (known?.probe.state ?? true);
    const earlier = known && known.order <= order;
    probes.set(
      key,
      earlier
        ? { probe: { ...known.probe, rendersText, state }, order: known.order }
        : { probe: { ...probe, rendersText, state, route }, order },
    );
  }
};

const busy: string[] = [];
const unrendered: string[] = [];

async function visit(page: Page, route: string, order: number): Promise<number> {
  const reached = await page.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded", timeout: 90_000 }).then(
    () => true,
    () => false,
  );
  if (!reached) return 0;
  await page.waitForLoadState("networkidle", { timeout: 15_000 }).then(
    () => undefined,
    () => busy.push(route),
  );
  const collect = record(route, order);
  const harvest = async () => {
    const harvested = await harvestRoute(page, input);
    collect(harvested);
    return harvested.probes.length;
  };
  await scrollThrough(page);
  if (!(await previewsLoaded(page))) return 0;
  const rendered = await harvest();
  await openSurfaces(page, harvest);
  return rendered;
}

async function visitOnFreshPage(browser: Browser, viewport: ViewportSize, route: string, order: number): Promise<number> {
  const page = await browser.newPage({ viewport });
  try {
    return await visit(page, route, order);
  } finally {
    await page.close();
  }
}

const WORKERS = 4;
const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
];
const requestedRoutes = process.argv.slice(2).filter((argument) => argument.startsWith("/"));
const documented = await documentedRoutes();
if (removedRoute && documented.includes(removedRoute)) throw new Error(`${removedRoute} is still documented`);
const harvestRoutes = requestedRoutes.length > 0 ? requestedRoutes : documented;
const routes = removedRoute ? [] : harvestRoutes;

const chrome = await chromium.launch({ headless: true, executablePath: browserExecutable });
try {
  let cursor = 0;
  const worker = async () => {
    while (cursor < routes.length) {
      const index = cursor;
      cursor += 1;
      const route = routes[index];
      for (const viewport of VIEWPORTS) {
        const rendered =
          (await visitOnFreshPage(chrome, viewport, route, index)) || (await visitOnFreshPage(chrome, viewport, route, index));
        if (!rendered) unrendered.push(`${route} at ${viewport.width}px`);
      }
      console.log(`[${index + 1}/${routes.length}] ${route} — ${probes.size} probes`);
    }
  };
  await Promise.all(Array.from({ length: WORKERS }, worker));
} finally {
  await chrome.close();
}

if (unrendered.length > 0) {
  console.error(`${unrendered.length} pages did not finish rendering, so this harvest is incomplete:\n  ${unrendered.join("\n  ")}`);
  process.exit(1);
}

const paintedKnobs = new Set(rules.flatMap((rule) => Object.values(rule.knobs)));
const vocabulary = new Set(input.anatomyAttributes);
// a probe is a promise that a documented page still renders this anatomy; drop it when the page or the paint is gone
const stale = (probe: ContrastProbe) =>
  !documented.includes(probe.route) ||
  Object.values(probe.knobs).some((knob) => !paintedKnobs.has(knob)) ||
  probe.anatomy.some((node) => Object.keys(node.attributes).some((name) => !vocabulary.has(name)));

const committedPath = path.join(process.cwd(), artifactPath);
const committed: ContrastProbe[] = existsSync(committedPath) ? JSON.parse(readFileSync(committedPath, "utf8")).probes : [];
for (const probe of committed) {
  const key = JSON.stringify([probe.knobs, probe.anatomy]);
  const refreshed = (selected(probe) && routes.includes(probe.route)) || probes.has(key);
  if (refreshed || (selected(probe) && stale(probe))) continue;
  probes.set(key, { probe, order: Number.MAX_SAFE_INTEGER });
}

const committedOrder = new Map(committed.map((probe, index) => [JSON.stringify(probe), index]));
const sorted = [...probes.values()]
  .map((entry) => entry.probe)
  .sort((left, right) => {
    if (requestedKnobPrefix || removedRoute) {
      const leftOrder = committedOrder.get(JSON.stringify(left)) ?? committed.length;
      const rightOrder = committedOrder.get(JSON.stringify(right)) ?? committed.length;
      if (leftOrder !== rightOrder) return leftOrder - rightOrder;
    }
    return JSON.stringify(left).localeCompare(JSON.stringify(right));
  });
const harvestedKnobs = new Set(sorted.flatMap((probe) => Object.values(probe.knobs)));
const uncovered = [...new Set(rules.flatMap((rule) => Object.values(rule.knobs)))].filter((knob) => !harvestedKnobs.has(knob)).sort();

const artifact: ContrastAnatomyArtifact = { version: 1, probes: sorted, uncovered };
const targets = [
  { path: artifactPath, content: `${JSON.stringify(artifact, null, 2)}\n` },
  {
    path: modulePath,
    content: formatGeneratedTypeScript(modulePath, contrastAnatomyModule(artifact)),
  },
];

let drift = false;
for (const target of targets) {
  const absolutePath = path.join(process.cwd(), target.path);
  const current = existsSync(absolutePath) ? readFileSync(absolutePath, "utf8") : "";
  if (current === target.content) continue;
  drift = true;
  if (checkOnly) {
    console.error(`- ${target.path} is out of date; run \`bun run sync:anatomy\``);
    continue;
  }
  writeFileSync(absolutePath, target.content);
}

if (checkOnly && drift) process.exit(1);
console.log(`${checkOnly ? "Checked" : "Harvested"} ${sorted.length} contrast probes covering ${harvestedKnobs.size} knobs.`);
if (busy.length > 0) console.log(`${busy.length} routes never went idle (harvested anyway): ${busy.join(", ")}`);
if (unreproduced.size > 0) {
  console.log(
    `${unreproduced.size} selectors paint from something outside the contract vocabulary, so no probe describes them:\n  ${[...unreproduced].sort().join("\n  ")}`,
  );
}
if (uncovered.length > 0) console.log(`${uncovered.length} knobs no documented route renders:\n  ${uncovered.join("\n  ")}`);
