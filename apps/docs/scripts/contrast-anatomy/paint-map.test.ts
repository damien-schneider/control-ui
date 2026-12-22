import { describe, expect, test } from "bun:test";
import { collectFillSelectors, collectPaintRules, collectPaints, interactionStates, queryableForm, splitByInteraction } from "./paint-map";

const rulesFor = (knob: string) => collectPaintRules().filter((rule) => Object.values(rule.knobs).includes(knob));

describe("paint rules", () => {
  test("a knob painted directly names no other painter", () => {
    const [rule] = rulesFor("--cui-tabs-surface-background");
    expect(rule?.knobs).toEqual({ fill: "--cui-tabs-surface-background" });
    expect(rule?.painter).toBeUndefined();
  });

  test("a state that hands its colours on through private properties is one rule with both roles", () => {
    const [rule] = rulesFor("--cui-pagination-link-active-foreground");
    expect(rule?.selector).toContain('[data-active="true"]');
    expect(rule?.knobs).toEqual({ text: "--cui-pagination-link-active-foreground", fill: "--cui-pagination-link-active-background" });
    expect(rule?.painter).toBe('.cui-pagination:where([data-control-family="pagination"][data-slot="link"])');
  });

  test("a knob an ancestor hands on is measured on the part that paints it", () => {
    const [rule] = rulesFor("--cui-popup-item-highlight-muted-foreground");
    expect(rule?.queryable).toContain('[data-popup-part="item"]');
    expect(rule?.painter).toContain('[data-slot="item-description"]');
    expect(rule?.knobs).toEqual({ text: "--cui-popup-item-highlight-muted-foreground" });
  });

  test("a part filled through a private property counts as a backdrop", () => {
    expect(collectFillSelectors()).toContain('.cui-stepper:where([data-control-family="stepper"][data-slot="indicator"])');
  });
});

describe("queryable form", () => {
  test.each([
    ["a:hover", "a"],
    ["a:disabled", "a"],
    ["a:hover:not(:disabled)", "a:not(:disabled)"],
    ["a:not(:active):hover", "a"],
    ["a:not( :active, [data-disabled] ):hover", "a:not([data-disabled])"],
    [":where(a:hover:not([data-open], :active))", ":where(a:not([data-open]))"],
    ["a:not([data-open], :has(:disabled)) b", "a:not([data-open], :has(:disabled)) b"],
    ["a:not([data-open], :has(:active)) b", "a:not([data-open]) b"],
    ["a:has(> b:focus-visible) c", "a c"],
    ["a:is(:hover, [data-highlighted]) b", "a b"],
    ["a:is(b:hover, [data-highlighted])", "a:is(b, [data-highlighted])"],
    [":where(a:first-child > b)", ":where(a > b)"],
  ])("%s is queried as %s", (selector, expected) => {
    expect(queryableForm(selector)).toBe(expected);
  });

  test("no recipe rule is left with an empty condition, which matches nothing", () => {
    const empty = collectPaintRules().filter(({ queryable, painter = "" }) => /\(\s*[,)]|,\s*[,)]/.test(`${queryable} ${painter}`));
    expect(empty.map(({ recipe, queryable }) => `${recipe}: ${queryable}`)).toEqual([]);
  });
});

describe("interaction states", () => {
  test.each([
    ["a:hover:not(:disabled)", [":hover"]],
    ["a:not(:hover)", []],
    [":where(a:is(:active, [data-popup-open]))", [":active"]],
    ["a:has(> b:focus-visible)", [":has :focus-visible"]],
    ["a:first-child", []],
  ])("%s waits on %j", (selector, expected) => {
    expect(interactionStates(selector)).toEqual(expected);
  });
});

describe("alternatives of one selector", () => {
  test.each([
    ["a:hover, b:hover", ["a:hover, b:hover"]],
    [":where(a:active), :where(a[data-active])", [":where(a:active)", ":where(a[data-active])"]],
    [":where(a:is(:active, [data-popup-open]))", [":where(a:is(:active))", ":where(a:is([data-popup-open]))"]],
    ["a:not(:hover, [data-open])", ["a:not(:hover, [data-open])"]],
    [":where(a:is(:hover, :active, [data-open]) b)", [":where(a:is(:hover) b)", ":where(a:is(:active) b)", ":where(a:is([data-open]) b)"]],
  ])("%s", (selector, expected) => {
    expect(splitByInteraction(selector)).toEqual(expected);
  });

  test("a sidebar row that is open or selected is read as it rests", () => {
    const resting = collectPaintRules().filter(
      ({ knobs, states }) => knobs.text === "--cui-sidebar-menu-button-active-foreground" && states.length === 0,
    );
    expect(resting.some(({ live }) => live.includes('[data-slot="menu-action"]') && live.includes("[data-popup-open]"))).toBe(true);
  });
});

describe("paints", () => {
  const paints = collectPaints();

  test("follow the order the stylesheet imports the recipes in", () => {
    const at = (fragment: string) => paints.findIndex(({ queryable, states }) => queryable.includes(fragment) && states.includes(":hover"));
    expect(at('[data-slot="menu-action"]')).toBeGreaterThan(-1);
    expect(at("[data-mobile-nav-item]")).toBeGreaterThan(at('[data-slot="menu-action"]'));
  });

  test("a live page still answers what an interaction does not decide", () => {
    const icon = paints.find(({ knob }) => knob === "--cui-sidebar-menu-button-icon-foreground");
    expect(icon?.live).toContain(":first-child");
    expect(icon?.queryable).not.toContain(":first-child");
    expect(icon?.states).toEqual([]);
  });
});
