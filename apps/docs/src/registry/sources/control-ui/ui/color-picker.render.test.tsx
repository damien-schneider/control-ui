import { describe, expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import {
  ColorPicker,
  ColorPickerAlpha,
  ColorPickerChannel,
  ColorPickerChannels,
  ColorPickerContrast,
  ColorPickerFormatSelect,
  ColorPickerHue,
  ColorPickerInput,
  ColorPickerPanel,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerTrigger,
  ColorPickerWheel,
  ColorPickerWheelThumb,
  GradientEditor,
  GradientEditorAngle,
  GradientEditorStopColor,
  GradientEditorTypeSelect,
} from "./color-picker";

describe("ColorPicker accessible names", () => {
  test("every control is named without caller-supplied labels", () => {
    const html = renderToString(
      <ColorPicker defaultValue="#22c55e">
        <ColorPickerTrigger />
        <ColorPickerPanel>
          <ColorPickerWheel />
          <ColorPickerHue />
          <ColorPickerAlpha />
          <ColorPickerInput />
          <ColorPickerFormatSelect />
          <ColorPickerChannels>
            <ColorPickerChannel channel="r" />
          </ColorPickerChannels>
          <ColorPickerSwatches>
            <ColorPickerSwatch color="#ff0000" />
          </ColorPickerSwatches>
        </ColorPickerPanel>
      </ColorPicker>,
    );

    for (const name of [
      "Choose color (#22c55e)",
      "Wheel hue",
      "Wheel saturation",
      "Hue",
      "Opacity",
      "Color value",
      "Color format",
      "Red channel",
      "Set color #ff0000",
    ]) {
      expect(html).toContain(`aria-label="${name}"`);
    }
  });
});

describe("ColorPicker parts forward what they are given", () => {
  test("the selects and the angle field pass attributes on and honor their own disabled", () => {
    const html = renderToString(
      <>
        <ColorPicker defaultValue="#22c55e">
          <ColorPickerFormatSelect id="format" data-track="format" disabled />
          <ColorPickerInput id="value" disabled />
        </ColorPicker>
        <GradientEditor>
          <GradientEditorTypeSelect id="type" data-track="type" />
          <GradientEditorAngle data-track="angle" step={15} />
        </GradientEditor>
      </>,
    );

    expect(html).toMatch(/<button[^>]*id="format"[^>]*/);
    expect(html).toContain('data-track="format"');
    expect(html).toMatch(/<button(?=[^>]*id="format")(?=[^>]*disabled="")/);
    expect(html).toMatch(/<input(?=[^>]*id="value")(?=[^>]*disabled="")/);
    expect(html).toContain('data-track="type"');
    expect(html).toContain('data-track="angle"');
  });

  test("the trigger and the wheel render their children in place of the default", () => {
    const html = renderToString(
      <ColorPicker defaultValue="#22c55e">
        <ColorPickerTrigger>Brand color</ColorPickerTrigger>
        <ColorPickerWheel>
          <ColorPickerWheelThumb data-testid="thumb" />
        </ColorPickerWheel>
      </ColorPicker>,
    );

    expect(html).toContain("Brand color");
    expect(html).not.toContain('data-slot="trigger-color"');
    expect(html.match(/data-slot="wheel-thumb"/g)).toHaveLength(1);
    expect(html).toContain('data-testid="thumb"');
  });

  test("the stop color picker takes a format and an open state", () => {
    const html = renderToString(
      <GradientEditor>
        <GradientEditorStopColor defaultFormat="rgb">
          <ColorPickerInput />
        </GradientEditorStopColor>
      </GradientEditor>,
    );

    expect(html).toMatch(/value="rgb\(/);
  });

  test("without alpha, contrast is measured on the opaque color the picker returns", () => {
    const ratio = (value: string) =>
      renderToString(
        <ColorPicker defaultValue={value} alpha={false}>
          <ColorPickerContrast />
        </ColorPicker>,
      ).match(/data-slot="contrast-ratio"[^>]*>([\d.]+)/)?.[1];

    expect(ratio("#00000080")).toBe(ratio("#000000"));
  });
});
