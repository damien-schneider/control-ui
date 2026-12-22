import { describe, expect, test } from "bun:test";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { InputGroup, InputGroupAddon } from "@/components/control-ui/ui/input-group";
import { Autocomplete, AutocompleteInput } from "./autocomplete";
import { Combobox, ComboboxInput } from "./combobox";
import { Field, FieldContent, FieldItem, FieldLabel, FieldSeparator, FieldTitle } from "./field";
import { Input } from "./input";
import { InputOTP } from "./input-otp";
import { NativeSelect } from "./native-select";
import { NumberField, NumberFieldGroup, NumberFieldInput } from "./number-field";
import { Radio, RadioGroup } from "./radio-group";
import { Textarea } from "./textarea";

function renderInField(control: ReactElement, tag: string) {
  const html = renderToStaticMarkup(
    <Field>
      <FieldLabel>Label</FieldLabel>
      {control}
    </Field>,
  );
  const controlTag = html.match(new RegExp(`<${tag}\\b[^>]*>`))?.[0] ?? "";
  const labelFor = html.match(/<label[^>]*\bfor="([^"]+)"/)?.[1];
  const controlId = controlTag.match(/\bid="([^"]+)"/)?.[1];
  return { labelFor, controlId };
}

describe("field controls register with Field", () => {
  test.each([
    ["textarea", <Textarea key="textarea" />],
    ["select", <NativeSelect key="select" />],
    [
      "input",
      <InputGroup key="input">
        <InputGroupAddon>@</InputGroupAddon>
        <Input />
      </InputGroup>,
    ],
  ] as const)("%s is labelled by its Field", (tag, control) => {
    const { labelFor, controlId } = renderInField(control, tag);
    expect(controlId).toBeDefined();
    expect(labelFor).toBe(controlId);
  });

  test("an input inside a group keeps field identity over caller attributes", () => {
    const html = renderToStaticMarkup(
      <InputGroup>
        <Input data-slot="custom" data-control-family="custom" />
      </InputGroup>,
    );
    expect(html).toMatch(/<input[^>]*data-slot="input"/);
    expect(html).toMatch(/<input[^>]*data-control-family="field"/);
  });

  test("InputOTP names its first slot from aria-label", () => {
    const html = renderToStaticMarkup(<InputOTP length={4} aria-label="Verification code" />);
    const labelId = html.match(/<span id="([^"]+)" hidden="">Verification code<\/span>/)?.[1];
    const inputs = html.match(/<input\b[^>]*>/g) ?? [];
    expect(labelId).toBeDefined();
    expect(inputs[0]).toContain(`aria-labelledby="${labelId}"`);
    expect(inputs[0]).not.toContain("aria-label=");
    expect(inputs[1]).toContain('aria-label="Character 2 of 4"');
  });

  test("InputOTP takes its name from a visible label through aria-labelledby", () => {
    const html = renderToStaticMarkup(<InputOTP length={4} aria-label="Ignored" aria-labelledby="code-label" />);
    const inputs = html.match(/<input\b[^>]*>/g) ?? [];
    expect(html).not.toContain("Ignored");
    expect(html).toMatch(/<div role="group" aria-labelledby="code-label"/);
    expect(inputs[0]).toContain('aria-labelledby="code-label"');
  });

  test("InputOTP slot names are replaceable for other languages", () => {
    const html = renderToStaticMarkup(<InputOTP length={4} slotLabel={(index, length) => `Chiffre ${index + 1} sur ${length}`} />);
    const inputs = html.match(/<input\b[^>]*>/g) ?? [];
    expect(inputs[1]).toContain('aria-label="Chiffre 2 sur 4"');
  });

  test.each([
    [
      "RadioGroup",
      <RadioGroup key="radio" aria-label="Plan" style={{ width: 240, "--cui-choice-size": "2rem" }}>
        <Radio value="pro" />
      </RadioGroup>,
      "item",
      "--cui-choice-size:2rem",
    ],
    ["InputOTP", <InputOTP key="otp" length={1} style={{ width: 240, "--cui-field-radius": "9px" }} />, "slot", "--cui-field-radius:9px"],
    [
      "NumberField",
      <NumberField key="number" style={{ width: 240, "--cui-field-radius": "9px" }}>
        <NumberFieldGroup>
          <NumberFieldInput />
        </NumberFieldGroup>
      </NumberField>,
      "group",
      "--cui-field-radius:9px",
    ],
    [
      "NativeSelect",
      <NativeSelect key="select" style={{ width: 240, "--cui-field-affordance-foreground": "red" }} />,
      "icon",
      "--cui-field-affordance-foreground:red",
    ],
    [
      "ComboboxInput",
      <Combobox key="combobox" items={["One"]}>
        <ComboboxInput style={{ width: 240, "--cui-field-affordance-foreground": "red" }} />
      </Combobox>,
      "trigger",
      "--cui-field-affordance-foreground:red",
    ],
    [
      "ComboboxInput in an InputGroup",
      <Combobox key="combobox-group" items={["One"]}>
        <InputGroup>
          <ComboboxInput style={{ width: 240, "--cui-field-affordance-foreground": "red" }} />
        </InputGroup>
      </Combobox>,
      "trigger",
      "--cui-field-affordance-foreground:red",
    ],
    [
      "AutocompleteInput",
      <Autocomplete key="autocomplete" items={["One"]} defaultValue="One">
        <AutocompleteInput style={{ width: 240, "--cui-field-affordance-hover-background": "red" }} />
      </Autocomplete>,
      "clear",
      "--cui-field-affordance-hover-background:red",
    ],
  ] as const)("%s hands the knobs in its style to the part they would not reach by inheritance", (_, control, slot, knob) => {
    const html = renderToStaticMarkup(control);
    const part = html.match(new RegExp(`<[a-z]+[^>]*data-slot="${slot}"[^>]*>`))?.[0];
    expect(part).toContain(knob);
    expect(html.match(/width:240px/g)).toHaveLength(1);
  });

  test("a part's own knob wins over the one its root hands down", () => {
    const html = renderToStaticMarkup(
      <RadioGroup aria-label="Plan" style={{ "--cui-choice-size": "2rem" }}>
        <Radio value="pro" style={{ "--cui-choice-size": "3rem" }} />
      </RadioGroup>,
    );
    expect(html.match(/<[a-z]+[^>]*data-slot="item"[^>]*>/)?.[0]).toContain("--cui-choice-size:3rem");
  });

  test("NativeSelect className sizes the wrapper its chevron is positioned in", () => {
    const html = renderToStaticMarkup(<NativeSelect className="w-40" />);
    expect(html).toMatch(/<div[^>]*data-slot="wrapper"[^>]*class="[^"]*\bw-40\b/);
    expect(html.match(/<select\b[^>]*>/)?.[0]).not.toContain("w-40");
  });

  test("a labelled FieldSeparator is one separator split around its text, not a line hidden behind it", () => {
    const html = renderToStaticMarkup(<FieldSeparator>Or continue with</FieldSeparator>);
    expect(html).toMatch(/role="separator"[^>]*><\/div><span[^>]*data-slot="separator-content"[^>]*>Or continue with<\/span><div/);
    expect(html.match(/role="separator"/g)).toHaveLength(2);
    expect(html.match(/<div[^>]*role="separator"[^>]*aria-hidden="true"|<div[^>]*aria-hidden="true"[^>]*role="separator"/g)).toHaveLength(
      1,
    );
  });

  test("choice cards in one radio group each label their own radio", () => {
    const html = renderToStaticMarkup(
      <Field>
        <RadioGroup defaultValue="generated" aria-label="Release workflow">
          {["generated", "manual"].map((value) => (
            <FieldItem key={value}>
              <FieldLabel variant="card">
                <Radio value={value} />
                <FieldContent>
                  <FieldTitle>{value}</FieldTitle>
                </FieldContent>
              </FieldLabel>
            </FieldItem>
          ))}
        </RadioGroup>
      </Field>,
    );
    const cards = html.match(/<label\b[^>]*data-variant="card"[^>]*>.*?<\/label>/g) ?? [];
    expect(cards).toHaveLength(2);
    for (const [index, card] of cards.entries()) {
      const labelFor = card.match(/^<label\b[^>]*\bfor="([^"]+)"/)?.[1];
      const radioInput = card.match(/<input\b[^>]*type="radio"[^>]*>/)?.[0] ?? "";
      expect(labelFor).toBeDefined();
      expect(radioInput).toContain(`id="${labelFor}"`);
      expect(radioInput).toContain(`value="${["generated", "manual"][index]}"`);
    }
  });
});
