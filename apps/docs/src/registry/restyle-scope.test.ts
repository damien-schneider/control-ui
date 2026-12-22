import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";
import { flattenCompound, subjectCompound } from "../../scripts/selector-bucketing";

type Node = selectorParser.Node;

const REGISTRY_DIR = fileURLToPath(new URL("./", import.meta.url));
const POSITION = /^:(?:nth-|(?:first|last|only)-(?:child|of-type)$)/;
const ATTRIBUTES_EVERY_PANEL_TOGGLES = new Set(["data-starting-style", "data-ending-style", "data-hidden"]);
const ATTRIBUTES_EVERY_PART_HAS = new Set(["data-control-ui", "data-control-family", "data-slot", "data-state"]);
const TAGS_EVERY_ICON_HAS = new Set(["svg", "path"]);

const stylesheets = ["sources", "skin-packs"].flatMap((root) =>
  readdirSync(path.join(REGISTRY_DIR, root), { encoding: "utf8", recursive: true })
    .map((file) => path.join(root, file))
    .filter((file) => file.endsWith(".css")),
);

const isPosition = (node: Node) => node.type === "pseudo" && POSITION.test(node.value);
const isLogical = (node: Node): node is selectorParser.Pseudo =>
  node.type === "pseudo" && (node.value === ":is" || node.value === ":where" || node.value === ":not");
const narrows = (node: Node) =>
  node.type === "attribute" || node.type === "class" || node.type === "id" || node.type === "tag" || isLogical(node);

const isPanelToggle = (node: Node) => node.type === "attribute" && ATTRIBUTES_EVERY_PANEL_TOGGLES.has(node.attribute);
const changesOnAnyPart = (nodes: Node[]): boolean =>
  nodes.some(
    (node) =>
      isPosition(node) || isPanelToggle(node) || (isLogical(node) && node.nodes.some((argument) => changesOnAnyPart(argument.nodes))),
  );

/** Browsers find the descendants to restyle by the last compound's first attribute, or by its tag when it has none. */
function restylesUnrelatedParts(subject: Node[]): boolean {
  if (subject.some((node) => node.type === "class" || node.type === "id")) return false;
  const attribute = subject.find((node) => node.type === "attribute");
  if (attribute) return ATTRIBUTES_EVERY_PART_HAS.has(attribute.attribute);
  const tag = subject.find((node) => node.type === "tag");
  return !tag || TAGS_EVERY_ICON_HAS.has(tag.value);
}

function reachesSharedDescendants(selector: selectorParser.Selector): boolean {
  const subject = subjectCompound(selector);
  const ancestors = selector.nodes.slice(0, selector.nodes.length - subject.length);
  if (changesOnAnyPart(ancestors) && flattenCompound(subject).some(restylesUnrelatedParts)) return true;
  return subject.filter(isLogical).some((logical) => logical.nodes.some(reachesSharedDescendants));
}

function countsUnnarrowedSiblings(selector: selectorParser.Selector): boolean {
  let offends = false;
  selector.walkPseudos((pseudo) => {
    if (!pseudo.value.startsWith(":nth-")) return;
    const preceding: Node[] = [];
    for (let node = pseudo.prev(); node && node.type !== "combinator"; node = node.prev()) preceding.push(node);
    const container = pseudo.parent?.parent;
    const insideHas = container?.type === "pseudo" && container.value === ":has";
    const negated = container?.type === "pseudo" && container.value === ":not";
    if (!insideHas && !negated && !preceding.some(narrows)) offends = true;
  });
  return offends;
}

function compoundAt(nodes: Node[], index: number): Node[] {
  const start = nodes.slice(0, index).findLastIndex(({ type }) => type === "combinator") + 1;
  const end = nodes.findIndex(({ type }, position) => position > index && type === "combinator");
  return nodes.slice(start, end === -1 ? undefined : end);
}

const SIBLING_COMBINATORS = new Set(["~", "+"]);

/** `:not()` names what a part is not, so only a type, class, id or attribute outside it tells the browser which siblings to look at. */
const namesItsParts = (compound: Node[]): boolean =>
  compound.some(
    (node) =>
      node.type === "attribute" ||
      node.type === "class" ||
      node.type === "id" ||
      node.type === "tag" ||
      (isLogical(node) && node.value !== ":not" && node.nodes.every((argument) => namesItsParts(subjectCompound(argument)))),
  );

const names = (compound: Node[], ...types: Node["type"][]) => compound.some(({ type }) => types.includes(type));

/** Chromium looks up sibling rules by the first sibling's class, id or attribute, and runs a rule that has none for every element added to a page. */
function reachesAnySibling({ nodes }: selectorParser.Selector): boolean {
  return nodes.some((node, index) => {
    if (node.type === "pseudo") return (node.value === ":has" || isLogical(node)) && node.nodes.some(reachesAnySibling);
    if (node.type !== "combinator" || !SIBLING_COMBINATORS.has(node.value.trim())) return false;
    const later = compoundAt(nodes, index + 1);
    if (!namesItsParts(later)) return true;
    const startsAHas = index === 0;
    if (startsAHas) return false;
    const earlierIsKeyed = flattenCompound(compoundAt(nodes, index - 1)).every((compound) => names(compound, "class", "id", "attribute"));
    return !earlierIsKeyed && !flattenCompound(later).every((compound) => names(compound, "class"));
  });
}

const STATES_EVERY_ANCESTOR_TAKES = new Set([":hover", ":focus-within", ":active"]);

const isDescendantCombinator = (node: Node) => node.type === "combinator" && node.value.trim() === "";

/** WebKit looks up a state's rules by the class in the state's own compound, and tries every rule that has none on each ancestor. */
function followsAnUnkeyedState({ nodes }: selectorParser.Selector, insideAnAncestor = false): boolean {
  return nodes.some((node, index) => {
    if (node.type !== "pseudo" || node.value === ":has") return false;
    const onAnAncestor = insideAnAncestor || nodes.slice(index).some(isDescendantCombinator);
    if (STATES_EVERY_ANCESTOR_TAKES.has(node.value)) return onAnAncestor && !names(compoundAt(nodes, index), "class");
    return node.nodes.some((argument) => followsAnUnkeyedState(argument, onAnAncestor));
  });
}

const EDGE_CHILD = /^:(?:first|last|only)-(?:child|of-type)$/;

const asksForAnEdge = (compound: Node[]): boolean =>
  compound.some(
    (node) =>
      (node.type === "pseudo" && EDGE_CHILD.test(node.value)) || (isLogical(node) && node.nodes.some(({ nodes }) => asksForAnEdge(nodes))),
  );

const CLASSES_NOTHING_LONG_SITS_IN = new Set(["cui-avatar", "cui-chat-composer", "cui-filter-bar", "tiptap"]);

const startsFromItsParent = (node: Node) =>
  node.type === "pseudo" &&
  node.value === ":where" &&
  node.nodes.every(
    ({ nodes }) => nodes.some((step) => step.type === "combinator" && step.value.trim() === ">") && names(nodes, "attribute"),
  );

/**
 * WebKit restyles everything inside a first or last child when a new sibling takes its place, if any rule ever asked which child it was.
 * It never asks when the parent's class, written outside `:where()`, is on no ancestor, or when the element already failed `:where(parent > *)`.
 */
function asksEveryElementForItsEdge(selector: selectorParser.Selector): boolean {
  const subject = subjectCompound(selector);
  const ancestors = selector.nodes.slice(0, selector.nodes.length - subject.length);
  if (ancestors.some((node) => node.type === "class" && CLASSES_NOTHING_LONG_SITS_IN.has(node.value))) return false;
  if (
    subject
      .slice(
        0,
        subject.findIndex((node) => asksForAnEdge([node])),
      )
      .some(startsFromItsParent)
  )
    return false;
  return flattenCompound(subject).some((compound) => asksForAnEdge(compound) && !names(compound, "class", "id", "attribute", "tag"));
}

function offenders(offends: (selector: selectorParser.Selector) => boolean): string[] {
  return stylesheets.flatMap((file) => {
    const found: string[] = [];
    postcss.parse(readFileSync(path.join(REGISTRY_DIR, file), "utf8")).walkRules((rule) => {
      if (rule.parent?.type === "atrule" && rule.parent.name.endsWith("keyframes")) return;
      selectorParser((selectors) => {
        selectors.each((selector) => {
          if (offends(selector))
            found.push(`${file}:${rule.source?.start?.line ?? "?"} ${selector.toString().replace(/\s+/g, " ").trim()}`);
        });
      }).processSync(rule.selector);
    });
    return found;
  });
}

test("a rule keyed on position or on a state every panel has finds its descendant by something few parts have, so it restyles only that", () => {
  expect(offenders(reachesSharedDescendants)).toEqual([]);
});

test("an :nth-child() is narrowed first, so it never makes the page body count its children", () => {
  expect(offenders(countsUnnarrowedSiblings)).toEqual([]);
});

test("a sibling rule names the sibling it styles, so adding a node to the page never restyles everything after it", () => {
  expect(offenders(reachesAnySibling)).toEqual([]);
});

test("a rule that shows a descendant on hover, focus, or press names its own part beside the state, so moving focus restyles only that part", () => {
  expect(offenders((selector) => followsAnUnkeyedState(selector))).toEqual([]);
});

test("a rule for the first or last child names the child or starts from its parent, so a new sibling never restyles everything inside the old one", () => {
  expect(offenders(asksEveryElementForItsEdge)).toEqual([]);
});

test("components space their children with gap, because Tailwind's space-* and divide-* ask every element on the page whether it is the last child", () => {
  const files = ["registry", "../app"].flatMap((root) =>
    readdirSync(path.join(REGISTRY_DIR, "..", root), { encoding: "utf8", recursive: true })
      .filter((file) => file.endsWith(".tsx"))
      .map((file) => path.join(root, file)),
  );
  expect(files.length).toBeGreaterThan(0);
  expect(
    files.filter((file) => /[\s"'`:]-?(?:space|divide)-[xy]\b/.test(readFileSync(path.join(REGISTRY_DIR, "..", file), "utf8"))),
  ).toEqual([]);
});
