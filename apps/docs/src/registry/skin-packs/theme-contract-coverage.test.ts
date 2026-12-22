import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss, { type AtRule, type Declaration, type Node, type Root, type Rule } from "postcss";
import { readCssRulesWithImports } from "../../../scripts/read-css";
import { REQUIRED_THEME_CONTRACT, THEME_CONTRACT, THEME_CONTRACT_NAMES } from "../lib/theme-contract";

const SKIN_ROOT_DEFAULTS_SELECTOR = /^:where\((?::root|\.dark:root), [^)]*\[data-skin\][^)]*\)$/;

const SKIN_PACKS_DIR = fileURLToPath(new URL("./", import.meta.url));
const CORE_THEME_PATH = fileURLToPath(new URL("../sources/control-ui/theme.css", import.meta.url));
const CORE_THEME = parseCss(CORE_THEME_PATH);

const packIds = readdirSync(SKIN_PACKS_DIR)
  .filter((entry) => statSync(path.join(SKIN_PACKS_DIR, entry)).isDirectory())
  .sort();

const ANATOMY_SELECTOR_PATTERN = /\[data-slot=/;
const CONTROL_UI_SCOPE_PATTERN = /\[data-control-(?:ui|family)=(?:"[^"]+"|'[^']+'|[a-z0-9-]+)\]/;
const HOST_TEXT_SELECTOR_PATTERN =
  /\[data-skin[^\n{]*\][^\n{]*(?:^|[\s>+~,(])(?:pre|code|kbd|button|input|textarea|select)(?=$|[\s.#:[>+~),{])/;
const ANY_SKIN_SELECTOR_PATTERN = /\[data-skin\s*=\s*(?:"[^"]+"|'[^']+'|[a-z0-9-]+)\]/g;

function parseCss(filePath: string): Root {
  return postcss.parse(readFileSync(filePath, "utf8"), { from: filePath });
}

function customDeclarations(root: Root): Declaration[] {
  const declarations: Declaration[] = [];
  root.walkDecls((declaration) => {
    if (declaration.prop.startsWith("--")) declarations.push(declaration);
  });
  return declarations;
}

function isAtRule(node: Node): node is AtRule {
  return node.type === "atrule";
}

function atRuleAncestors(node: Node): AtRule[] {
  const ancestors: AtRule[] = [];
  let parent: Node | undefined = node.parent;
  while (parent) {
    if (isAtRule(parent)) ancestors.push(parent);
    parent = parent.parent;
  }
  return ancestors;
}

function declarationRule(declaration: Declaration): Rule | undefined {
  return declaration.parent?.type === "rule" ? declaration.parent : undefined;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function exactSkinSelectorPattern(id: string, flags = ""): RegExp {
  const escaped = escapeRegExp(id);
  return new RegExp(`\\[data-skin\\s*=\\s*(?:"${escaped}"|'${escaped}'|${escaped})\\]`, flags);
}

function selectorOnlyScopesSkin(selector: string, id: string): boolean {
  const withoutSkin = selector.replace(exactSkinSelectorPattern(id, "g"), "").replace(/\[data-skin\]/g, "");
  return (
    withoutSkin
      .replace(/:not\(\s*\.dark\s*\)/g, "")
      .replace(/\.dark\b/g, "")
      .replace(/:root\b/g, "")
      .replace(/:where\(/g, "")
      .replace(/[(),\s]/g, "").length === 0
  );
}

function coreContractDeclarationIsAllowed(declaration: Declaration): boolean {
  const atRules = atRuleAncestors(declaration);
  if (atRules.some((atRule) => atRule.name === "theme")) {
    return !declaration.important && declaration.value.trim() === `var(${declaration.prop})`;
  }

  const selectorForDerived = declarationRule(declaration)?.selector ?? "";
  if (SKIN_ROOT_DEFAULTS_SELECTOR.test(selectorForDerived.trim())) {
    return atRules.length === 0 && !declaration.important;
  }

  const reducedMotionTokens = new Set(["--duration-fast", "--duration-base", "--duration-slow"]);
  const isReducedMotionOverride =
    reducedMotionTokens.has(declaration.prop) && declaration.value.trim() === "0ms" && declaration.important === true;
  if (
    isReducedMotionOverride &&
    atRules.some((atRule) => atRule.name === "media" && /prefers-reduced-motion\s*:\s*reduce/.test(atRule.params))
  ) {
    return true;
  }

  const selector = declarationRule(declaration)?.selector ?? "";
  return isReducedMotionOverride && /\[data-motion\s*=\s*(?:"reduced"|'reduced'|reduced)\]/.test(selector);
}

function sourceLabel(declaration: Declaration): string {
  const line = declaration.source?.start?.line ?? "?";
  return `${line}: ${declaration.prop} in ${declarationRule(declaration)?.selector ?? "an at-rule"}`;
}

function componentCssOffenders(root: Root): string[] {
  const offenders: string[] = [];
  root.walkAtRules((atRule) => {
    if (atRule.name === "layer" && /\bcomponents\b/.test(atRule.params)) offenders.push("@layer components");
    if (atRule.name === "utility") offenders.push("@utility");
    if (atRule.name === "keyframes") offenders.push("@keyframes");
  });
  root.walkRules((rule) => {
    if (/\[data-(?:ui|slot|control|component)=/.test(rule.selector)) offenders.push(`component selector: ${rule.selector}`);
  });
  return offenders;
}

function selectorLineOffenders(css: string, pattern: RegExp, requiredPattern: RegExp): string[] {
  return css
    .split("\n")
    .map((line, index) => ({ line: line.trim(), number: index + 1 }))
    .filter(({ line }) => pattern.test(line) && !requiredPattern.test(line))
    .map(({ line, number }) => `${number}: ${line}`);
}

function unscopedAnatomySelectors(root: Root): string[] {
  const offenders: string[] = [];
  root.walkRules((rule) => {
    for (const selector of rule.selectors) {
      if (!ANATOMY_SELECTOR_PATTERN.test(selector) || CONTROL_UI_SCOPE_PATTERN.test(selector)) continue;
      offenders.push(`${rule.source?.start?.line ?? "?"}: ${selector}`);
    }
  });
  return offenders;
}

function isSkinRootSelector(selector: string): boolean {
  if (!ANY_SKIN_SELECTOR_PATTERN.test(selector)) return false;
  ANY_SKIN_SELECTOR_PATTERN.lastIndex = 0;
  return (
    selector
      .replace(ANY_SKIN_SELECTOR_PATTERN, "")
      .replace(/:not\(\s*\.dark\s*\)/g, "")
      .replace(/\.dark\b/g, "")
      .replace(/:root\b/g, "")
      .replace(/:where\(/g, "")
      .replace(/[(),\s]/g, "").length === 0
  );
}

function rootBlockDeclarationOffenders(root: Root): string[] {
  const offenders: string[] = [];
  root.walkRules((rule) => {
    if (!isSkinRootSelector(rule.selector)) return;
    for (const node of rule.nodes) {
      if (node.type === "decl" && !node.prop.startsWith("--")) offenders.push(`${rule.selector}: ${node.prop}`);
    }
  });
  return offenders;
}

describe("theme contract ownership", () => {
  test("the baseline resolves every required token without a skin", () => {
    const declared = new Set(
      customDeclarations(CORE_THEME)
        .filter((declaration) => declarationRule(declaration)?.selector === ":where(:root, [data-skin])")
        .map((declaration) => declaration.prop),
    );
    expect(REQUIRED_THEME_CONTRACT.filter((token) => !declared.has(token.name))).toEqual([]);
  });

  test("the contract names each token once", () => {
    expect(THEME_CONTRACT_NAMES.size).toBe(THEME_CONTRACT.length);
  });

  test("core defaults stay at zero specificity", () => {
    const offenders = customDeclarations(CORE_THEME)
      .filter((declaration) => THEME_CONTRACT_NAMES.has(declaration.prop) && !coreContractDeclarationIsAllowed(declaration))
      .map(sourceLabel);
    expect(offenders).toEqual([]);
  });
});

describe("skin pack theme.css stays within the token contract", () => {
  for (const id of packIds) {
    const themePath = path.join(SKIN_PACKS_DIR, id, "theme.css");
    const skinPath = path.join(SKIN_PACKS_DIR, id, "skin.css");
    const themeCss = readFileSync(themePath, "utf8");
    const skinCss = readCssRulesWithImports(skinPath);
    const themeRoot = postcss.parse(themeCss, { from: themePath });
    const skinRoot = postcss.parse(skinCss, { from: skinPath });

    test(`${id}/theme.css declares only contract tokens`, () => {
      const offenders = [
        ...new Set(
          customDeclarations(themeRoot)
            .map((declaration) => declaration.prop)
            .filter((name) => !THEME_CONTRACT_NAMES.has(name)),
        ),
      ].sort();
      expect(offenders).toEqual([]);
    });

    test(`${id}/theme.css declarations are scoped to its exact skin root`, () => {
      const offenders = customDeclarations(themeRoot).flatMap((declaration) => {
        const rule = declarationRule(declaration);
        return rule && selectorOnlyScopesSkin(rule.selector, id) ? [] : [sourceLabel(declaration)];
      });
      expect(offenders).toEqual([]);
    });

    test(`${id}/theme.css does not include component CSS`, () => {
      expect(componentCssOffenders(themeRoot)).toEqual([]);
    });

    test(`${id}/skin.css redeclares contract tokens only under a component scope`, () => {
      const offenders = [
        ...new Set(
          customDeclarations(skinRoot)
            .filter((declaration) => THEME_CONTRACT_NAMES.has(declaration.prop))
            .filter((declaration) => {
              const rule = declarationRule(declaration);
              return !rule || selectorOnlyScopesSkin(rule.selector, id);
            })
            .map(sourceLabel),
        ),
      ].sort();
      expect(offenders).toEqual([]);
    });

    test(`${id}/skin.css component selectors are Control UI scoped`, () => {
      expect(unscopedAnatomySelectors(skinRoot)).toEqual([]);
    });

    test(`${id}/skin.css avoids host text element selectors`, () => {
      expect(selectorLineOffenders(skinCss, HOST_TEXT_SELECTOR_PATTERN, CONTROL_UI_SCOPE_PATTERN)).toEqual([]);
    });

    test(`${id}/skin.css reads roles or ramp steps, never Tailwind palette stops`, () => {
      expect(skinCss.match(/var\(--color-[a-z]+-\d+\)/g) ?? []).toEqual([]);
    });

    test(`${id} sets a skin variable in a layer only when no unlayered rule already decides it`, () => {
      const rootVariables = [themeRoot, skinRoot].flatMap(customDeclarations).filter((declaration) => {
        const rule = declarationRule(declaration);
        return rule && selectorOnlyScopesSkin(rule.selector, id);
      });
      const isLayered = (declaration: Declaration) => atRuleAncestors(declaration).some((atRule) => atRule.name === "layer");
      const decidedOutsideLayers = new Set(rootVariables.filter((declaration) => !isLayered(declaration)).map(({ prop }) => prop));
      const ignored = rootVariables.filter((declaration) => isLayered(declaration) && decidedOutsideLayers.has(declaration.prop));
      expect(ignored.map(sourceLabel)).toEqual([]);
    });

    test(`${id}/skin.css root skin blocks declare variables only`, () => {
      expect(rootBlockDeclarationOffenders(skinRoot)).toEqual([]);
    });
  }
});
