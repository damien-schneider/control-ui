import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";
import { controlAttribute, familyAttribute, identityAttribute, isFamilyQualifierAttribute, slotAttribute } from "./control-anatomy";
import { knobPrefix, recipesDir } from "./knob-contracts/collect";
import { flattenCompound, subjectCompound } from "./selector-bucketing";
import type { AnatomyPair } from "./stamped-anatomy";

type Element = Map<string, string>;
type Requirement = readonly [attribute: string, value: string];

const keysAnatomy = (attribute: string): boolean =>
  attribute === identityAttribute || attribute === familyAttribute || attribute === slotAttribute || isFamilyQualifierAttribute(attribute);

function subjectRequirements(selector: string): Requirement[][] {
  const subjects: Requirement[][] = [];
  selectorParser((root) => {
    root.each((current) => {
      for (const compound of flattenCompound(subjectCompound(current))) {
        subjects.push(
          compound.flatMap((node): Requirement[] => {
            if (node.type !== "attribute" || node.operator !== "=" || !node.value) return [];
            return keysAnatomy(node.attribute) || node.attribute === controlAttribute ? [[node.attribute, node.value]] : [];
          }),
        );
      }
    });
  }).processSync(selector);
  return subjects.filter((requirements) => requirements.length > 0);
}

const elementName = (element: Element): string =>
  `${element.get(identityAttribute) ?? element.get(familyAttribute)}/${element.get(slotAttribute)}`;

/** The parts where a skin's re-value of the knob stands between the caller's override and the paint. */
export type KnobReach = (selector: string, knob: string) => string[];

type RecipeSites = {
  owners: Map<string, Set<Element>>;
  nestedOwners: Map<string, Set<Element>>;
  readers: Map<string, Set<Element>>;
  outermost: Map<string, string>;
};

/** `:not(C *)` on a declaring rule: only the outermost C declares the knob, and the parts nested in it inherit. */
const outermostGuard = (selector: string): string | undefined => /:not\([^()]* \*\)/.exec(selector.replace(/\s+/g, " "))?.[0];

const KNOB_REFERENCE = new RegExp(`var\\(\\s*(${knobPrefix}[\\w-]+)`, "g");

/**
 * A knob belongs to the elements its recipe declares it on: a caller sets it there and the parts below inherit.
 * A skin that re-values it on one of those parts replaces what the caller set above, so the override stops at the skin.
 */
export function createKnobReach(stamped: readonly AnatomyPair[][]): KnobReach {
  const elements: Element[] = stamped.map((pairs) => new Map(pairs));
  const matching = (selector: string): Element[] => {
    const subjects = subjectRequirements(selector);
    return elements.filter((element) =>
      subjects.some((requirements) => requirements.every(([attribute, value]) => element.get(attribute) === value)),
    );
  };

  const sites: RecipeSites = { owners: new Map(), nestedOwners: new Map(), readers: new Map(), outermost: new Map() };
  const record = (target: Map<string, Set<Element>>, knob: string, found: readonly Element[]): void => {
    const known = target.get(knob) ?? new Set<Element>();
    for (const element of found) known.add(element);
    target.set(knob, known);
  };
  const recordDeclared = (selector: string, found: readonly Element[], declared: readonly string[]): void => {
    const guard = outermostGuard(selector);
    for (const knob of declared) {
      record(sites.owners, knob, found);
      if (guard) sites.outermost.set(knob, guard);
      else record(sites.nestedOwners, knob, found);
    }
  };
  for (const file of readdirSync(recipesDir).filter((name) => name.endsWith(".css"))) {
    postcss.parse(readFileSync(path.join(recipesDir, file), "utf8"), { from: file }).walkRules((rule) => {
      const declarations = rule.nodes.filter((node) => node.type === "decl");
      const declared = declarations.map(({ prop }) => prop).filter((prop) => prop.startsWith(knobPrefix));
      const read = declarations.flatMap(({ value }) => Array.from(value.matchAll(KNOB_REFERENCE), ([, knob]) => knob));
      if (declared.length + read.length === 0) return;
      for (const selector of rule.selectors) {
        const found = matching(selector);
        recordDeclared(selector, found, declared);
        for (const knob of read) record(sites.readers, knob, found);
      }
    });
  }

  return (selector, knob) => {
    const owners = sites.owners.get(knob);
    if (!owners) return [];
    const matched = matching(selector);
    const below = matched.filter((element) => !owners.has(element));
    const missesOwner = below.length === matched.length;
    const intercepting = missesOwner ? below : below.filter((element) => sites.readers.get(knob)?.has(element));
    const guard = sites.outermost.get(knob);
    if (guard && outermostGuard(selector) !== guard) {
      intercepting.push(...matched.filter((element) => owners.has(element) && !sites.nestedOwners.get(knob)?.has(element)));
    }
    return [...new Set(intercepting.map(elementName))].sort();
  };
}
