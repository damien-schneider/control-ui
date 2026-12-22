"use client";

import type { GradientInterpolation, GradientType } from "@/components/control-ui/lib/gradient";
import { useGradientEditor } from "@/components/control-ui/ui/gradient-editor";
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  type NumberFieldProps,
  NumberFieldScrubArea,
} from "@/components/control-ui/ui/number-field";
import { Select, SelectContent, SelectItem, SelectTrigger, type SelectTriggerProps, SelectValue } from "@/components/control-ui/ui/select";

type GradientEditorSelectProps = Omit<SelectTriggerProps, "children" | "value">;

export type GradientEditorTypeSelectProps = GradientEditorSelectProps & { labels?: Partial<Record<GradientType, string>> };
export type GradientEditorInterpolationSelectProps = GradientEditorSelectProps;

export type GradientEditorAngleProps = Omit<NumberFieldProps, "children" | "value" | "defaultValue" | "onValueChange">;

const GRADIENT_TYPE_LABELS: Record<GradientType, string> = { linear: "Linear", radial: "Radial", conic: "Conic" };
const GRADIENT_INTERPOLATION_LABELS: Record<GradientInterpolation, string> = { srgb: "sRGB", oklab: "OKLab", oklch: "OKLCH" };
const WHOLE_DEGREES: Intl.NumberFormatOptions = { maximumFractionDigits: 0 };

function GradientEditorSelect<TValue extends string>({
  value,
  onValueChange,
  labels,
  defaultLabel,
  size = "sm",
  disabled: disabledProp,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: GradientEditorSelectProps & {
  value: TValue;
  onValueChange: (value: TValue) => void;
  labels: Record<TValue, string>;
  defaultLabel: string;
}) {
  const { disabled, readOnly } = useGradientEditor();
  return (
    <Select<TValue> value={value} onValueChange={onValueChange} items={labels} disabled={disabled || disabledProp} readOnly={readOnly}>
      <SelectTrigger
        size={size}
        aria-label={ariaLabelledBy === undefined ? (ariaLabel ?? defaultLabel) : ariaLabel}
        aria-labelledby={ariaLabelledBy}
        {...props}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries<string>(labels).map(([option, label]) => (
          <SelectItem key={option} value={option}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function GradientEditorTypeSelect({ labels, ...props }: GradientEditorTypeSelectProps) {
  const { type, setType } = useGradientEditor();
  return (
    <GradientEditorSelect
      value={type}
      onValueChange={setType}
      labels={{ ...GRADIENT_TYPE_LABELS, ...labels }}
      defaultLabel="Gradient type"
      {...props}
    />
  );
}

export function GradientEditorInterpolationSelect(props: GradientEditorInterpolationSelectProps) {
  const { interpolation, setInterpolation } = useGradientEditor();
  return (
    <GradientEditorSelect
      value={interpolation}
      onValueChange={setInterpolation}
      labels={GRADIENT_INTERPOLATION_LABELS}
      defaultLabel="Gradient color space"
      {...props}
    />
  );
}

export function GradientEditorAngle({
  size = "sm",
  disabled: disabledProp,
  readOnly: readOnlyProp,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: GradientEditorAngleProps) {
  const { type, angle, setAngle, disabled, readOnly } = useGradientEditor();
  if (type === "radial") return null;
  return (
    <NumberField
      size={size}
      min={0}
      max={360}
      format={WHOLE_DEGREES}
      {...props}
      value={angle}
      disabled={disabled || disabledProp}
      readOnly={readOnly || readOnlyProp}
      onValueChange={(next) => {
        if (next !== null) setAngle(next);
      }}
    >
      <NumberFieldGroup className="w-full">
        <NumberFieldInput
          aria-label={ariaLabelledBy === undefined ? (ariaLabel ?? "Gradient angle") : ariaLabel}
          aria-labelledby={ariaLabelledBy}
        />
        <NumberFieldScrubArea>°</NumberFieldScrubArea>
      </NumberFieldGroup>
    </NumberField>
  );
}
