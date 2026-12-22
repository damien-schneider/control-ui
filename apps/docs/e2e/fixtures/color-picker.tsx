import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ColorPicker,
  ColorPickerFormatSelect,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerSwatches,
  GradientEditor,
  GradientEditorTrack,
} from "@/components/control-ui/ui/color-picker";

function Fixture() {
  const [color, setColor] = useState("#7038f4");
  return (
    <div style={{ display: "grid", gap: 32, inlineSize: 360, padding: 24 }}>
      <ColorPicker value={color} onValueChange={setColor} format="hex">
        <ColorPickerInput />
        <ColorPickerFormatSelect />
        <ColorPickerSwatches>
          <ColorPickerSwatch color="#ef4444" />
          <ColorPickerSwatch color="#22c55e" />
        </ColorPickerSwatches>
      </ColorPicker>
      <output data-testid="color">{color}</output>
      <GradientEditor>
        <GradientEditorTrack />
      </GradientEditor>
    </div>
  );
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<Fixture />);
