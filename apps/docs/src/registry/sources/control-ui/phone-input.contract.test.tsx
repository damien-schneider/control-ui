import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { array, object, string } from "zod";

import { Field } from "./ui/field";
import { PhoneInput } from "./ui/phone-input";

const MANIFEST = object({
  dependencies: array(string()),
  files: array(object({ path: string() })),
  registryDependencies: array(string()),
}).parse(JSON.parse(readFileSync(new URL("../../../../registry/control-ui/phone-input.json", import.meta.url), "utf8")));

describe("phone input registry contract", () => {
  test("renders a telephone control and submits only canonical E.164", () => {
    const html = renderToString(
      <PhoneInput defaultCountry="FR" name="phone" value="+33612345678" onValueChange={() => {}} aria-label="Phone number" />,
    );

    expect(html).toContain('type="tel"');
    expect(html).toContain('aria-label="Phone number"');
    expect(html.match(/name="phone"/g)).toHaveLength(1);
    expect(html).toContain('type="hidden"');
    expect(html).toContain('value="+33612345678"');
  });

  test("keeps the formatted text out of the submission inside a named field", () => {
    const html = renderToString(
      <Field name="phone">
        <PhoneInput defaultCountry="FR" name="phone" value="+33612345678" onValueChange={() => {}} aria-label="Phone number" />
      </Field>,
    );

    expect(html.match(/name="phone"/g)).toHaveLength(1);
    expect(html).toContain('type="hidden" name="phone" value="+33612345678"');
  });

  test("submits an empty value instead of dropping the key", () => {
    const html = renderToString(<PhoneInput defaultCountry="FR" name="phone" aria-label="Phone number" />);

    expect(html).toContain('type="hidden" name="phone" value=""');
  });

  test("forwards invalid, disabled, and read-only states", () => {
    const html = renderToString(<PhoneInput defaultCountry="FR" aria-invalid disabled readOnly />);

    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain("disabled");
    expect(html).toContain("readOnly");
  });

  test("names its own field kind, which the phone input knobs are declared on", () => {
    const root = renderToString(<PhoneInput defaultCountry="FR" />).match(/<div[^>]*data-slot="root"[^>]*>/)?.[0];

    expect(root).toContain('data-field-kind="phone-input"');
    expect(root).toContain('data-control="true"');
  });

  test("applies layout styles to the field root only", () => {
    const html = renderToString(
      <PhoneInput defaultCountry="FR" style={{ width: "12rem", "--cui-phone-input-country-border-color": "oklch(0.5 0.1 250)" }} />,
    );

    expect(html.match(/width:12rem/g)).toHaveLength(1);
  });

  test("owns its domain helper and references shared primitives", () => {
    const paths = MANIFEST.files.map((file) => file.path);
    expect(paths).toEqual(
      expect.arrayContaining([
        "src/registry/knob-contracts/phone-input-knobs.ts",
        "src/registry/lib/phone-input-format.ts",
        "src/registry/lib/phone-number.ts",
        "src/registry/sources/control-ui/recipes/phone-input.css",
        "src/registry/sources/control-ui/ui/phone-input.tsx",
      ]),
    );
    expect(paths.filter((path) => path.startsWith("src/registry/sources/control-ui/ui/"))).toEqual([
      "src/registry/sources/control-ui/ui/phone-input.tsx",
    ]);
    expect(MANIFEST.dependencies.some((dependency) => dependency.startsWith("libphonenumber-js@"))).toBe(true);
    expect(MANIFEST.dependencies.some((dependency) => dependency.startsWith("react-phone-number-input@"))).toBe(true);
    expect(MANIFEST.dependencies.some((dependency) => dependency.startsWith("zod@"))).toBe(true);
    expect(MANIFEST.registryDependencies).toEqual(expect.arrayContaining(["command", "core", "input-group", "popover"]));
  });
});
