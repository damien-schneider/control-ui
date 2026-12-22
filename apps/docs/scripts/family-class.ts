/* biome-ignore-all lint/suspicious/noExplicitAny: Babel parser nodes are the dynamic input boundary for anatomy scanning. */

import { parse } from "@babel/parser";
import selectorParser from "postcss-selector-parser";
import { familyAttribute, familyClass } from "./control-anatomy";
import { flattenCompound, subjectCompound } from "./selector-bucketing";

type Node = selectorParser.Node;

const FAMILY_IN_SELECTOR = new RegExp(`\\[${familyAttribute}="([\\w-]+)"\\]`, "g");

const familyOf = (compound: Node[]): string | undefined => {
  const attribute = compound.find((node) => node.type === "attribute" && node.attribute === familyAttribute);
  return attribute?.type === "attribute" ? attribute.value : undefined;
};

export const familiesIn = (css: string): string[] =>
  [...css.matchAll(FAMILY_IN_SELECTOR)].flatMap(([, family]) => (family ? [family] : []));

/** Parts a browser cannot look up by family: the selector names one family without its class, or a family's class without the family. */
export function selectorsWithoutFamilyClass(selectorText: string, families: Iterable<string>): string[] {
  const familyClasses = new Set([...families].map(familyClass));
  const offenders: string[] = [];
  selectorParser((selectors) => {
    selectors.each((selector) => {
      const subject = subjectCompound(selector);
      const [family, ...otherFamilies] = new Set(flattenCompound(subject).map(familyOf));
      const expected = family && otherFamilies.length === 0 ? [familyClass(family)] : [];
      const actual = subject.flatMap((node) => (node.type === "class" && familyClasses.has(node.value) ? [node.value] : []));
      if (actual.join() !== expected.join()) offenders.push(selector.toString().trim());
    });
  }).processSync(selectorText);
  return offenders;
}

const nameOf = (node: any): string | undefined => node?.name?.name ?? node?.key?.value ?? node?.key?.name;

const isNode = (value: unknown): boolean => typeof value === "object" && value !== null;

const childrenOf = (node: any): any[] =>
  Object.entries(node)
    .filter(([key, value]) => key !== "loc" && isNode(value))
    .map(([, value]) => value);

const namesClass = (node: any, className: string): boolean =>
  (node.type === "StringLiteral" && node.value.split(/\s+/).includes(className)) ||
  childrenOf(node).some((child) => namesClass(child, className));

const propsOf = (node: any): any[] => {
  if (node.type === "JSXOpeningElement") return node.attributes;
  return node.type === "ObjectExpression" ? node.properties : [];
};

const CLASS_PROPS = new Set(["className", "class", "viewportClassName"]);

const isFunction = (node: any): boolean => /^(?:Arrow)?Function/.test(node.type);

/** Names a function takes its caller's props under, `className` included. */
function propsWithClassName(fn: any): string[] {
  return fn.params.flatMap((param: any) => {
    if (param.type === "Identifier") return [param.name];
    if (param.type !== "ObjectPattern" || param.properties.some((property: any) => nameOf(property) === "className")) return [];
    return param.properties.flatMap((property: any) => (property.type === "RestElement" ? [property.argument.name] : []));
  });
}

type Host = { props: any[]; overriding: string[]; scope: any };

const isStringLiteral = (node: any): boolean => node?.type === "StringLiteral";

const namesFamilyClass = (prop: any, className: string): boolean =>
  CLASS_PROPS.has(nameOf(prop) ?? "") && namesClass(prop.value, className);

/** The family these props stamp without its class, or with a caller's class spread over it. */
function familyStampedOnProps(props: any[], host: Host): any {
  const family = props.find((prop) => nameOf(prop) === familyAttribute)?.value;
  if (!isStringLiteral(family)) return;
  const className = familyClass(family.value);
  const replaced = props
    .slice(props.findIndex((prop) => namesFamilyClass(prop, className)) + 1)
    .some((prop) => prop.type === "JSXSpreadAttribute" && host.overriding.includes(prop.argument.name));
  const named = [...props, ...host.props].some((prop) => namesFamilyClass(prop, className));
  return replaced || !named ? family : undefined;
}

/** The family `element.dataset.controlFamily = "card"` sets, when the function around it never names the class. */
function familySetOnElement(node: any, host: Host): any {
  if (node.type !== "AssignmentExpression" || node.left.property?.name !== "controlFamily") return;
  return isStringLiteral(node.right) && !namesClass(host.scope, familyClass(node.right.value)) ? node.right : undefined;
}

/**
 * Lines that stamp a family on an element without the class its rules are looked up by, or let a caller's `className`
 * replace that class. A bundle handed to another component's part, such as `viewportProps`, may name the class in the
 * class prop next to it, and code that builds an element may name it anywhere in the same function.
 */
export function stampsWithoutFamilyClass(source: string): string[] {
  const offenders: string[] = [];
  const visit = (node: any, host: Host): void => {
    const props = propsOf(node);
    const family = familyStampedOnProps(props, host) ?? familySetOnElement(node, host);
    if (family) offenders.push(`${family.loc.start.line} ${familyClass(family.value)}`);
    const startsScope = isFunction(node) || node.type === "ClassMethod";
    const inner = {
      props: node.type === "JSXOpeningElement" ? props : host.props,
      overriding: isFunction(node) ? propsWithClassName(node) : host.overriding,
      scope: startsScope ? node : host.scope,
    };
    for (const child of childrenOf(node)) visit(child, inner);
  };
  const { program } = parse(source, { sourceType: "module", plugins: ["typescript", "jsx"] });
  visit(program, { props: [], overriding: [], scope: program });
  return offenders;
}
