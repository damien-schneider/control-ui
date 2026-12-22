import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import { familiesIn, selectorsWithoutFamilyClass, stampsWithoutFamilyClass } from "../../scripts/family-class";

const DOCS_DIR = fileURLToPath(new URL("../../", import.meta.url));
const REGISTRY_CODE = ["sources", "blocks", "examples", "lib", "hooks"].map((folder) => `src/registry/${folder}`);
/** Lists each part's attributes; `audit-theme.ts` builds the elements from them and adds the class. */
const PARTS_DESCRIBED_AS_DATA = "app/(features)/theme-accessibility/";

function filesIn(roots: string[], extension: RegExp): string[] {
  return roots.flatMap((root) =>
    readdirSync(path.join(DOCS_DIR, root), { encoding: "utf8", recursive: true })
      .map((file) => path.join(root, file))
      .filter((file) => extension.test(file) && !/\.test\.tsx?$/.test(file) && !file.startsWith(PARTS_DESCRIBED_AS_DATA)),
  );
}

const read = (file: string) => readFileSync(path.join(DOCS_DIR, file), "utf8");

describe("the class a part's rules are looked up by", () => {
  test("is carried by every element that stamps a family", () => {
    const files = filesIn([...REGISTRY_CODE, "app", "scripts", "e2e"], /\.tsx?$/);
    expect(files.length).toBeGreaterThan(0);
    expect(files.flatMap((file) => stampsWithoutFamilyClass(read(file)).map((offender) => `${file}:${offender}`))).toEqual([]);
  });

  test("keys every recipe rule that names one family", () => {
    const recipes = filesIn(["src/registry/sources"], /\.css$/).map((file) => ({ file, css: read(file) }));
    const families = new Set(recipes.flatMap(({ css }) => familiesIn(css)));
    expect(families.size).toBeGreaterThan(0);
    const offenders: string[] = [];
    for (const { file, css } of recipes) {
      postcss.parse(css).walkRules((rule) => {
        const selectors = selectorsWithoutFamilyClass(rule.selector, families);
        offenders.push(...selectors.map((selector) => `${file}:${rule.source?.start?.line} ${selector}`));
      });
    }
    expect(offenders).toEqual([]);
  });
});

describe("reading stamps and selectors", () => {
  test.each([
    ["a literal class", '<div data-control-family="card" className="cui-card flex" />', []],
    ["a merged class", '<div data-control-family="card" className={cn("cui-card", className)} />', []],
    ["props handed to another part", '<Area viewportClassName="cui-card" viewportProps={{ "data-control-family": "card" }} />', []],
    ["a DOM spec", '["div", { "data-control-family": "card", class: "cui-card" }]', []],
    ["an element built in code", '() => { el.dataset.controlFamily = "card"; el.className = "cui-card"; }', []],
    ["an element built without the class", '() => { el.dataset.controlFamily = "card"; }', ["1 cui-card"]],
    ["no class", '<div data-control-family="card" className={className} />', ["1 cui-card"]],
    ["another family's class", '<div data-control-family="card" className="cui-cards" />', ["1 cui-card"]],
    [
      "a caller's class merged in",
      '({ className, ...props }) => <div data-control-family="card" className={cn("cui-card", className)} {...props} />',
      [],
    ],
    ["a caller's class set first", '(props) => <div {...props} data-control-family="card" className="cui-card" />', []],
    ["a caller's class set last", '(props) => <div data-control-family="card" className="cui-card" {...props} />', ["1 cui-card"]],
    [
      "a caller's class left in the rest",
      '({ id, ...props }) => <div data-control-family="card" className="cui-card" {...props} />',
      ["1 cui-card"],
    ],
  ])("reads %s", (_name, source, offenders) => {
    expect(stampsWithoutFamilyClass(`const part = ${source};`)).toEqual(offenders);
  });

  test.each([
    ["a part with its class", '.cui-card:where([data-control-family="card"][data-slot="root"])', []],
    ["a part two families share", '[data-slot="actions"]:where(:is([data-control-family="code"], [data-control-family="code-diff"]))', []],
    ["a class of a chart library", ".cui-chart-arc", []],
    ["an element inside a part", '[data-control-family="card"]:where([data-slot="icon"]) > :where(svg)', []],
    ["a part without its class", '[data-control-family="card"]:where([data-slot="root"])', ["itself"]],
    ["a class without its family", '.cui-card:where([data-slot="root"])', ["itself"]],
    ["another family's class", '.cui-item:where([data-control-family="card"])', ["itself"]],
  ])("reads %s", (_name, selector, offenders) => {
    expect(selectorsWithoutFamilyClass(selector, ["card", "item"])).toEqual(offenders.map(() => selector));
  });
});
