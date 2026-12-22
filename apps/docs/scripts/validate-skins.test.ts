import { afterAll, describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { knobPrefix } from "./knob-contracts/collect";
import { validateSkinFiles } from "./validate-skins";

const directory = mkdtempSync(path.join(tmpdir(), "control-ui-skin-validator-"));
afterAll(() => rmSync(directory, { recursive: true, force: true }));

function writeSkin(css: string): string {
  const file = path.join(directory, "skin.css");
  writeFileSync(file, css);
  return file;
}

function validate(css: string) {
  const failures = validateSkinFiles([writeSkin(css)]);
  return { exitCode: failures.length > 0 ? 1 : 0, stderr: failures.join("\n") };
}

describe("skin validator", () => {
  test("the CLI rejects semantic surface selectors without Control UI ownership, exiting non-zero", () => {
    const file = writeSkin('[data-skin="test"] [data-surface="floating"] { color: red; }');
    const result = Bun.spawnSync(["bun", "scripts/validate-skins.ts", `--skin=${file}`], { cwd: process.cwd() });
    expect(result.exitCode).toBe(1);
    expect(result.stderr.toString()).toContain("semantic selector is not Control UI scoped");
  }, 30_000);

  test("rejects a knob re-valued below the element its recipe declares it on, where a caller's root override would stop", () => {
    const below = validate(
      '@layer components { [data-skin="test"] :where([data-control-family="tabs"][data-slot="list"]) { --cui-tabs-font-weight: 400; } }',
    );
    expect(below.exitCode).toBe(1);
    expect(below.stderr).toContain("--cui-tabs-font-weight is re-valued on tabs/list");

    const variantBelow = validate(
      '@layer components { [data-skin="test"] :where([data-control-family="avatar"][data-slot="badge"][data-status="busy"]) { --cui-avatar-badge-foreground: red; } }',
    );
    expect(variantBelow.stderr).toContain("--cui-avatar-badge-foreground is re-valued on avatar/badge");
  });

  test("rejects a knob re-valued on every field part when the recipe declares it on the outermost one only", () => {
    const parts = '[data-control-family="field"][data-field-kind="field"]';
    const everyPart = validate(`@layer components { [data-skin="test"] :where(${parts}) { --cui-field-label-font-size: 1rem; } }`);
    expect(everyPart.stderr).toContain("--cui-field-label-font-size is re-valued on field/");
    const outermost = `@layer components { [data-skin="test"] :where(${parts}:not(${parts} *)) { --cui-field-label-font-size: 1rem; } }`;
    expect(validate(outermost).stderr).toBe("");
  });

  test("accepts a knob re-valued on the element its recipe declares it on, whatever attribute keys that element", () => {
    const accepted = [
      '[data-control-family="tabs"][data-slot="root"] { --cui-tabs-font-weight: 400; }',
      '[data-control-family="popup"][data-popup-kind="toast"][data-slot="root"] { --cui-popup-title-font-weight: 500; }',
      '[data-control-family="field"][data-field-kind="native-select"][data-slot="wrapper"] { --cui-field-affordance-shadow: 0 0 transparent; }',
      '[data-control-family="button"][data-control="true"][data-variant="solid"] { --cui-button-radius: 0px; }',
      '[data-control-family="choice"] { --cui-choice-border-color: red; }',
    ];
    for (const rule of accepted) expect(validate(`@layer components { [data-skin="test"] ${rule} }`).stderr).toBe("");
  });

  test("accepts scoped contract selectors", () => {
    expect(
      validate('@layer components { [data-skin="test"] [data-slot="root"][data-control-family="button"] { --button-bg: red; } }').exitCode,
    ).toBe(0);
    expect(
      validate('@layer components { [data-skin="test"] [data-control-family][data-control="true"] { cursor: crosshair; } }').exitCode,
    ).toBe(0);
  });

  test("rejects paint outside @layer components, where it outranks the consumer's className", () => {
    const unlayered = validate('[data-skin="test"] [data-control-ui="button"][data-slot="content"] { letter-spacing: 0.02em; }');
    expect(unlayered.exitCode).toBe(1);
    expect(unlayered.stderr).toContain("paints outside every @layer");

    const utilities = validate('@layer utilities { [data-skin="test"] [data-control-ui="button"][data-slot="content"] { gap: 2px; } }');
    expect(utilities.exitCode).toBe(1);
    expect(utilities.stderr).toContain("above the recipes and below utilities");
  });

  test("rejects paint that bypasses a knob, and @apply that hides it", () => {
    const result = validate(`
      @layer components {
        [data-skin="test"] [data-control-ui="button"][data-slot="root"] { color: red; }
        [data-skin="test"] [data-control-ui="button"][data-slot="root"] { @apply p-2; }
      }
    `);
    const error = result.stderr;
    expect(result.exitCode).toBe(1);
    expect(error).toContain("paints color directly");
    expect(error).toContain(`${knobPrefix}button-foreground`);
    expect(error).toContain("@apply p-2 on Control UI anatomy");
  });

  test("rejects generic anatomy paint that bypasses family knobs", () => {
    const result = validate('@layer components { [data-skin="test"] [data-control-family][data-control="true"] { background: red; } }');
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain("paints background directly");
  });

  test("accepts the library's own effects, which compose through @apply", () => {
    expect(
      validate('@layer components { [data-skin="test"] [data-slot="root"][data-control-family="button"] { @apply shimmer-text; } }')
        .exitCode,
    ).toBe(0);
  });

  test("reads a family outside :where() and the part inside as one element", () => {
    const rule = (part: string) =>
      validate(`@layer components { [data-skin="test"] [data-control-family="button"]:where(${part}) { --cui-button-radius: 0px; } }`);
    expect(rule('[data-slot="root"]').exitCode).toBe(0);
    expect(rule('[data-slot="rooot"]').stderr).toContain("unknown part button:rooot");
    expect(rule('[data-slot="root"][data-variant="solidd"]').exitCode).toBe(1);
  });

  test("rejects a part keyed by identity, which no longer selects the family's knobs", () => {
    const result = validate('@layer components { [data-skin="test"] [data-control-ui="button"][data-slot="root"] { --button-bg: red; } }');
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain("anatomy part keys data-slot without data-control-family");
  });

  test("rejects unknown, unscoped, and bare-host selectors", () => {
    const result = validate(`
      [data-control-ui="missing"][data-slot="root"] { color: red; }
      [data-skin="test"] button { color: red; }
    `);
    const error = result.stderr;
    expect(result.exitCode).toBe(1);
    expect(error).toContain("unknown scope missing");
    expect(error).toContain("not scoped by data-skin");
    expect(error).toContain("bare host selector");
  });

  test("validates reordered parts, pseudo selectors, and state values structurally", () => {
    const result = validate(`
      [data-skin="test"] [data-slot="missing"][data-control-ui="button"] { color: red; }
      [data-skin="test"] [data-control-ui="button"]:hover[data-slot="missing"] { color: red; }
      [data-skin="test"] [data-control-ui="button"][data-slot="root"][data-variant="definitely-not-real"] { color: red; }
    `);
    const error = result.stderr;
    expect(result.exitCode).toBe(1);
    expect(error.match(/unknown part button:missing/g)).toHaveLength(2);
    expect(error).toContain("unsupported state value button:root data-variant=definitely-not-real");
  });

  test("rejects none on a shadow knob the recipe composes into a list", () => {
    const surface = '[data-skin="test"] [data-control-family="popup"][data-popup-part="surface"]';
    const voided = validate(`@layer components { ${surface} { ${knobPrefix}popup-shadow: none; } }`);
    expect(voided.exitCode).toBe(1);
    expect(voided.stderr).toContain(`${knobPrefix}popup-shadow: none voids the box-shadow list`);

    expect(validate(`@layer components { ${surface} { ${knobPrefix}popup-shadow: 0 0 transparent; } }`).exitCode).toBe(0);
  });

  test("accepts none on a shadow knob the recipe paints alone", () => {
    const button = '[data-skin="test"] [data-control-family="button"][data-control="true"]';
    expect(validate(`@layer components { ${button} { ${knobPrefix}button-shadow: none; } }`).exitCode).toBe(0);
  });

  test("rejects :not(.dark) as a light-only gate, which also matches below the dark element", () => {
    const button = '[data-control-family="button"][data-control="true"]';
    const ancestor = validate(
      `@layer components { :where(:not(.dark)) [data-skin="test"] ${button} { ${knobPrefix}button-radius: 1px; } }`,
    );
    expect(ancestor.exitCode).toBe(1);
    expect(ancestor.stderr).toContain(":not(.dark) also matches in dark mode");

    const scope = validate(`@layer components { [data-skin="test"]:not(.dark) ${button} { ${knobPrefix}button-radius: 1px; } }`);
    expect(scope.exitCode).toBe(1);
    expect(scope.stderr).toContain(":not(.dark) also matches in dark mode");
  });

  test("accepts a light base reset under .dark, and a negation that cannot match below the dark element", () => {
    const button = '[data-control-family="button"][data-control="true"]';
    const result = validate(`
      @layer components {
        [data-skin="test"] ${button} { ${knobPrefix}button-radius: 1px; }
        .dark[data-skin="test"] ${button}, .dark [data-skin="test"] ${button} { ${knobPrefix}button-radius: 2px; }
        :root:not(.dark)[data-skin="test"] ${button} { ${knobPrefix}button-radius: 3px; }
        [data-skin="test"]:not(.dark, .dark *) ${button} { ${knobPrefix}button-radius: 4px; }
      }
    `);
    expect(result.stderr).toBe("");
  });

  test("rejects a family no element carries and a popup part its scope never stamps", () => {
    const result = validate(`
      @layer components {
        [data-skin="test"] [data-control-family="buton"] { ${knobPrefix}button-radius: 1px; }
        [data-skin="test"] [data-control-ui="tooltip"][data-popup-part="list-surface"][data-control-family="popup"] { ${knobPrefix}popup-radius: 1px; }
      }
    `);
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('[data-control-family="buton"] is stamped on no element');
    expect(result.stderr).toContain(
      '[data-control-family="popup"][data-control-ui="tooltip"][data-popup-part="list-surface"] is stamped on no element',
    );
  });

  test("accepts popup parts stamped literally, conditionally, and under a negated kind", () => {
    const result = validate(`
      @layer components {
        [data-skin="test"] [data-control-ui="select"][data-popup-part="list-surface"][data-control-family="popup"] { ${knobPrefix}popup-radius: 1px; }
        [data-skin="test"] [data-control-ui="command"][data-slot="root"][data-control-family="popup"][data-popup-part="surface"] { ${knobPrefix}popup-radius: 1px; }
        [data-skin="test"] [data-control-family="popup"][data-popup-part="surface"]:not([data-popup-kind="drawer"]) { ${knobPrefix}popup-radius: 1px; }
      }
    `);
    expect(result.stderr).toBe("");
  });

  test("accepts paint on a part the recipe only names as the ancestor of a knob-painted one", () => {
    const table = '[data-skin="test"] [data-control-family="table"][data-slot="root"]';
    expect(validate(`@layer components { ${table} { box-shadow: 0 0 0 1px red; } }`).stderr).toBe("");
  });

  test("a knob a recipe paints on one popup kind owns that kind, not every popup surface", () => {
    const dialog = '[data-control-ui="dialog"][data-popup-part="surface"][data-control-family="popup"]';
    const command =
      '[data-control-ui="command"][data-slot="root"][data-control-family="popup"][data-popup-kind="command"][data-popup-part="surface"]';
    expect(validate(`@layer components { [data-skin="test"] :where(${dialog}) { padding: 1.5rem; } }`).stderr).toBe("");
    const bypass = validate(`@layer components { [data-skin="test"] :where(${command}) { padding: 0.25rem; } }`);
    expect(bypass.stderr).toContain("paints padding directly — re-value --cui-popup-command-padding instead");
  });

  test("rejects re-valuing a computed corner, which breaks the nesting it solves for", () => {
    const result = validate(':root[data-skin="test"] { --radius-popup-item: 0.5rem; --radius-popover: 12px; }');
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain("--radius-popover is computed from other tokens");
    expect(result.stderr).not.toContain("--radius-popup-item ");
  });
});
