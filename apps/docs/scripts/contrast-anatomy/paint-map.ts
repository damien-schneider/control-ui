import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";

export const recipesDir = "src/registry/sources/control-ui/recipes";
const stylesEntry = "app/globals.css";
const skinContractPath = "public/r/skin-contract.json";

export type PaintRole = "text" | "fill" | "boundary";

const PAINT_PROPERTIES: Record<string, PaintRole> = {
  color: "text",
  background: "fill",
  "background-color": "fill",
  "border-color": "boundary",
  "outline-color": "boundary",
};

/** One recipe rule that paints from a knob: the selector its part matches, and the knob each role reads. */
export type PaintRule = {
  recipe: string;
  selector: string;
  /** Pseudo-classes cannot be reproduced by a query, so the harvest matches on this form and forces the knob instead. */
  queryable: string;
  /** The same form for a page that is still live, which answers everything but an interaction. */
  live: string;
  /** The interactions this paint waits on. */
  states: string[];
  /** Whether it paints only at some screen or container size, where the order of the other rules says nothing about it. */
  conditional: boolean;
  knobs: Partial<Record<PaintRole, string>>;
  /** The part that paints, when this rule only hands it the knob through a private `--_` property. */
  painter?: string;
};

/** One declaration of a color, whatever it reads, in the order the cascade weighs them. */
export type Paint = Pick<PaintRule, "queryable" | "live" | "states"> & { role: PaintRole; knob?: string };

const knobReference = (value: string) => value.match(/^var\((--cui-[a-z0-9-]+)\)$/)?.[1];
const privateReference = (value: string) => value.match(/^var\((--_[a-z0-9-]+)\)$/)?.[1];

/** Every recipe rule weighs the same, so the order the stylesheet imports them in settles which one paints. */
function recipeFiles(cwd: string) {
  const styles = readFileSync(path.join(cwd, stylesEntry), "utf8");
  const importedAt = (file: string) => {
    const position = styles.indexOf(`${recipesDir}/${file}"`);
    if (position < 0) throw new Error(`${stylesEntry} does not import ${file}`);
    return position;
  };
  return readdirSync(path.join(cwd, recipesDir))
    .filter((name) => name.endsWith(".css"))
    .sort((left, right) => importedAt(left) - importedAt(right));
}

const parseRecipe = (cwd: string, file: string) => postcss.parse(readFileSync(path.join(cwd, recipesDir, file), "utf8"), { from: file });

const INTERACTION_STATES = new Set([":hover", ":focus", ":focus-visible", ":focus-within", ":active"]);

/** The page answers these, but the `div`s an anatomy is rebuilt from never match them. */
const LIVE_PAGE_CONDITIONS = new Set([":first-child", ":last-child", ":disabled"]);

function dependsOnInteraction(node: selectorParser.Node): boolean {
  if (node.type === "pseudo" && INTERACTION_STATES.has(node.value)) return true;
  return "nodes" in node && node.nodes.some(dependsOnInteraction);
}

function dropInteractionExclusions(negation: selectorParser.Pseudo) {
  for (const excluded of [...negation.nodes]) if (dependsOnInteraction(excluded)) excluded.remove();
  if (negation.nodes.length === 0) negation.remove();
}

type SelectorContainer = selectorParser.Root | selectorParser.Selector | selectorParser.Pseudo;
type Conditions = ReadonlySet<string>;

const countsAsMet = (node: selectorParser.Node | undefined, conditions: Conditions) =>
  node?.type === "pseudo" && conditions.has(node.value);

const hasMetAlternative = ({ nodes }: selectorParser.Pseudo, conditions: Conditions) =>
  nodes.some((alternative) => alternative.nodes.length === 1 && countsAsMet(alternative.nodes[0], conditions));

/** Taking only the state's name out would leave `:not()`, which `:where()` forgives by matching nothing. */
function meetConditions(container: SelectorContainer, conditions: Conditions) {
  for (const node of [...container.nodes]) {
    if (node.type === "selector") meetConditions(node, conditions);
    if (node.type !== "pseudo") continue;
    const waitsOnPart = node.value === ":has" && dependsOnInteraction(node);
    if (node.value === ":not") dropInteractionExclusions(node);
    else if (countsAsMet(node, conditions) || hasMetAlternative(node, conditions) || waitsOnPart) node.remove();
    else meetConditions(node, conditions);
  }
}

const withConditionsMet = (conditions: Conditions) => selectorParser((root) => meetConditions(root, conditions));

const interactionsMet = withConditionsMet(INTERACTION_STATES);
const everythingMet = withConditionsMet(new Set([...INTERACTION_STATES, ...LIVE_PAGE_CONDITIONS]));

const onOneLine = (selector: string) => selector.replace(/\s+/g, " ").replaceAll("( ", "(").replaceAll(" )", ")").trim();

export const queryableForm = (selector: string) => onOneLine(everythingMet.processSync(selector));
const liveForm = (selector: string) => onOneLine(interactionsMet.processSync(selector));

/** The interactions a selector waits on. One that a descendant answers is not the same state as the part's own. */
export function interactionStates(selector: string): string[] {
  const states = new Set<string>();
  const collect = (container: SelectorContainer, prefix = "") => {
    for (const node of container.nodes) {
      if (node.type === "selector") collect(node, prefix);
      if (node.type !== "pseudo" || node.value === ":not") continue;
      if (INTERACTION_STATES.has(node.value)) states.add(prefix + node.value);
      collect(node, node.value === ":has" ? ":has " : prefix);
    }
  };
  selectorParser((root) => collect(root)).processSync(selector);
  return [...states];
}

const ALTERNATIVE_LISTS = new Set([":is", ":where"]);

function alternativeLists(container: SelectorContainer): SelectorContainer[] {
  const nested = container.nodes.flatMap((node) => {
    if (node.type === "selector") return alternativeLists(node);
    return node.type === "pseudo" && ALTERNATIVE_LISTS.has(node.value) ? alternativeLists(node) : [];
  });
  return container.type === "selector" ? nested : [container, ...nested];
}

/** One rule can paint a pressed part and an open one alike. Taken apart, each selector waits on one set of interactions. */
export function splitByInteraction(selector: string): string[] {
  const parse = () => selectorParser().astSync(selector);
  const statesOf = (alternative: selectorParser.Node) => interactionStates(String(alternative)).join();
  for (const [index, list] of alternativeLists(parse()).entries()) {
    const kinds = new Set(list.nodes.map(statesOf));
    if (kinds.size < 2) continue;
    return [...kinds].flatMap((kind) => {
      const root = parse();
      for (const alternative of [...alternativeLists(root)[index].nodes]) if (statesOf(alternative) !== kind) alternative.remove();
      return splitByInteraction(String(root));
    });
  }
  return [onOneLine(selector)];
}

const matchersOf = (selector: string) => ({
  queryable: queryableForm(selector),
  live: liveForm(selector),
  states: interactionStates(selector),
});

const paintDeclarations = (rule: postcss.Rule) =>
  (rule.nodes ?? []).flatMap((node) => {
    const role = node.type === "decl" ? PAINT_PROPERTIES[node.prop] : undefined;
    return node.type === "decl" && role ? [{ role, knob: knobReference(node.value) }] : [];
  });

function paintedKnobs(rule: postcss.Rule): PaintRule["knobs"] {
  const knobs: PaintRule["knobs"] = {};
  for (const { role, knob } of paintDeclarations(rule)) if (knob) knobs[role] = knob;
  return knobs;
}

type PrivatePaint = { painter: string; role: PaintRole };

function collectPrivatePaints(recipes: { root: postcss.Root }[]) {
  const paints = new Map<string, PrivatePaint[]>();
  for (const { root } of recipes) {
    root.walkDecls(({ parent, prop, value }) => {
      const role = PAINT_PROPERTIES[prop];
      const property = privateReference(value);
      if (!(role && property && parent instanceof postcss.Rule)) return;
      paints.set(property, [...(paints.get(property) ?? []), { painter: queryableForm(parent.selector), role }]);
    });
  }
  return paints;
}

/** A state rule often sets a private property instead of the paint itself, so its knobs are grouped by the part that reads them. */
function handedOnKnobs(rule: postcss.Rule, privatePaints: Map<string, PrivatePaint[]>) {
  const byPainter = new Map<string, PaintRule["knobs"]>();
  for (const node of rule.nodes ?? []) {
    if (node.type !== "decl") continue;
    const knob = knobReference(node.value);
    if (!knob) continue;
    for (const { painter, role } of privatePaints.get(node.prop) ?? []) {
      byPainter.set(painter, { ...byPainter.get(painter), [role]: knob });
    }
  }
  return byPainter;
}

const holdsEverywhere = ({ name, params }: postcss.AtRule) => name === "layer" || name === "supports" || params === "(hover: hover)";

function isConditional(rule: postcss.Rule): boolean {
  for (let parent = rule.parent; parent && parent.type !== "root"; parent = parent.parent)
    if (parent instanceof postcss.AtRule && !holdsEverywhere(parent)) return true;
  return false;
}

export function collectPaintRules(cwd = process.cwd()): PaintRule[] {
  const recipes = recipeFiles(cwd).map((file) => ({ recipe: path.basename(file, ".css"), root: parseRecipe(cwd, file) }));
  const privatePaints = collectPrivatePaints(recipes);
  const rules: PaintRule[] = [];
  for (const { recipe, root } of recipes) {
    root.walkRules((rule) => {
      const knobs = paintedKnobs(rule);
      const handedOn = handedOnKnobs(rule, privatePaints);
      for (const selector of splitByInteraction(rule.selector)) {
        const source = { recipe, selector, conditional: isConditional(rule), ...matchersOf(selector) };
        if (Object.keys(knobs).length > 0) rules.push({ ...source, knobs });
        for (const [painter, handed] of handedOn) rules.push({ ...source, knobs: handed, painter });
      }
    });
  }
  return rules;
}

/** Every color a recipe declares at any screen size, first to last: the last one that matches a part is the one it shows. */
export function collectPaints(cwd = process.cwd()): Paint[] {
  const paints: Paint[] = [];
  for (const file of recipeFiles(cwd)) {
    parseRecipe(cwd, file).walkRules((rule) => {
      if (isConditional(rule)) return;
      const declarations = paintDeclarations(rule);
      if (declarations.length === 0) return;
      for (const matchers of splitByInteraction(rule.selector).map(matchersOf))
        for (const declaration of declarations) paints.push({ ...matchers, ...declaration });
    });
  }
  return paints;
}

/** Where each knob is set, and which knobs that value reads: an ancestor belongs in an anatomy when the leaf reads what it declares. */
export type KnobSources = {
  declaredBy: Record<string, string[]>;
  readsKnobs: Record<string, string[]>;
};

export function collectKnobSources(cwd = process.cwd()): KnobSources {
  const sources: KnobSources = { declaredBy: {}, readsKnobs: {} };
  const append = (index: Record<string, string[]>, knob: string, value: string) => {
    const known = index[knob] ?? [];
    known.push(value);
    index[knob] = known;
  };
  for (const file of recipeFiles(cwd)) {
    parseRecipe(cwd, file).walkRules((rule) => {
      const selector = queryableForm(rule.selector);
      for (const node of rule.nodes ?? []) {
        if (node.type !== "decl" || !node.prop.startsWith("--cui-")) continue;
        append(sources.declaredBy, node.prop, selector);
        for (const match of node.value.matchAll(/var\((--cui-[a-z0-9-]+)/g)) append(sources.readsKnobs, node.prop, match[1]);
      }
    });
  }
  return sources;
}

/** A skin can only repaint what a recipe already paints, so these selectors mark every ancestor that may fill. */
export function collectFillSelectors(cwd = process.cwd()): string[] {
  return [...new Set(collectPaintRules(cwd).flatMap((rule) => (rule.knobs.fill ? [rule.painter ?? rule.queryable] : [])))].sort();
}

/** Every ancestor whose declarations the leaf's knobs depend on, followed through knob-to-knob references. */
export function knobHostSelectors(knobs: readonly string[], sources: KnobSources): string[] {
  const pending = [...knobs];
  const seen = new Set<string>();
  const selectors = new Set<string>();
  while (pending.length > 0) {
    const knob = pending.pop();
    if (!knob || seen.has(knob)) continue;
    seen.add(knob);
    for (const selector of sources.declaredBy[knob] ?? []) selectors.add(selector);
    pending.push(...(sources.readsKnobs[knob] ?? []));
  }
  return [...selectors].sort();
}

type ContractPart = { states?: { attribute: string }[] };
type SkinContract = { scopes: Record<string, { parts: Record<string, ContractPart> }> };

/**
 * They describe a moment of the harvest rather than a paint the eye can read: a running transition, how far
 * the page was scrolled, or an id generated for that render.
 */
const TRANSIENT_ATTRIBUTES = [
  "data-starting-style",
  "data-ending-style",
  "data-scrolling",
  "data-overflow-x-start",
  "data-overflow-x-end",
  "data-overflow-y-start",
  "data-overflow-y-end",
  "data-id",
];

/**
 * The attributes an anatomy node carries: the markers and states a skin is allowed to select on, plus
 * whatever core recipes select on. Anything outside that vocabulary cannot change a paint, so it is noise.
 */
export function collectAnatomyAttributes(cwd = process.cwd()): string[] {
  const attributes = new Set(["data-slot", "data-control-family"]);
  for (const selector of [
    ...collectPaintRules(cwd).flatMap((rule) => [rule.selector, rule.painter ?? ""]),
    ...Object.values(collectKnobSources(cwd).declaredBy).flat(),
  ]) {
    for (const match of selector.matchAll(/\[([a-z-]+)[=\]]/g)) attributes.add(match[1]);
  }
  const contract: SkinContract = JSON.parse(readFileSync(path.join(cwd, skinContractPath), "utf8"));
  for (const scope of Object.values(contract.scopes)) {
    for (const part of Object.values(scope.parts)) for (const state of part.states ?? []) attributes.add(state.attribute);
  }
  for (const transient of TRANSIENT_ATTRIBUTES) attributes.delete(transient);
  return [...attributes].sort();
}
