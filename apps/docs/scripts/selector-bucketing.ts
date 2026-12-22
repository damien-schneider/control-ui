import selectorParser from "postcss-selector-parser";

type Selector = selectorParser.Selector;
type Node = selectorParser.Node;

const isFlattenable = (node: Node): node is selectorParser.Pseudo =>
  node.type === "pseudo" && (node.value === ":where" || node.value === ":is");

export function subjectCompound(selector: Selector): Node[] {
  const compound: Node[] = [];
  for (const node of selector.nodes) {
    if (node.type === "combinator") compound.length = 0;
    else compound.push(node);
  }
  return compound;
}

export function flattenCompound(compound: Node[]): Node[][] {
  let flattened: Node[][] = [[]];
  for (const node of compound) {
    if (!isFlattenable(node)) {
      flattened = flattened.map((nodes) => [...nodes, node]);
      continue;
    }
    const tails = node.nodes.flatMap((argument) => flattenCompound(subjectCompound(argument)));
    flattened = flattened.flatMap((nodes) => tails.map((tail) => [...nodes, ...tail]));
  }
  return flattened;
}

export function isWrappedWhole(selector: Selector): boolean {
  const subject = subjectCompound(selector).filter((node) => node.type !== "comment");
  return subject.length > 0 && subject.every((node) => node.type === "pseudo" && (node.value === ":where" || node.value.startsWith("::")));
}

/** `[family]:where([slot])` describes one element; this writes it as `:where([family][slot])`, the way text checks read it. */
export function joinSubject(selectorText: string): string {
  return selectorParser((selectors) => {
    selectors.walkPseudos((where) => {
      if (where.value !== ":where" || where.nodes.length !== 1) return;
      const outside: Node[] = [];
      for (let node = where.prev(); node && node.type !== "combinator"; node = node.prev()) outside.unshift(node);
      const inside = where.nodes[0];
      const anchor = subjectCompound(inside)[0];
      if (!anchor || !outside.some((node) => node.type === "attribute" || node.type === "class")) return;
      for (const node of outside) {
        node.remove();
        node.spaces.before = "";
        inside.insertBefore(anchor, node);
      }
      anchor.rawSpaceBefore = "";
    });
  }).processSync(selectorText);
}
