"use client";

import type { ComponentProps, CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";
import { useColorArea } from "@/components/control-ui/hooks/use-color-area";
import type { ColorPickerKnobStyle } from "@/components/control-ui/knob-contracts/color-picker-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { pointToHueSat, pointToSaturationValue } from "@/components/control-ui/lib/color";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { useColorPicker } from "@/components/control-ui/ui/color-picker-context";

export type ColorPickerAreaProps = Omit<ComponentProps<"div">, "style"> & {
  style?: CSSProperties & ColorPickerKnobStyle;
  saturationLabel?: string;
  brightnessLabel?: string;
};

export type ColorPickerAreaThumbProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & ColorPickerKnobStyle };

export type ColorPickerWheelProps = Omit<ComponentProps<"div">, "style"> & {
  style?: CSSProperties & ColorPickerKnobStyle;
  hueLabel?: string;
  saturationLabel?: string;
};

export type ColorPickerWheelThumbProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & ColorPickerKnobStyle };

export function ColorPickerArea({
  className,
  style,
  children,
  ref,
  saturationLabel = "Saturation",
  brightnessLabel = "Brightness",
  onPointerDown: onPointerDownProp,
  ...props
}: ColorPickerAreaProps) {
  const { hsva, setHsva, disabled } = useColorPicker();
  const { areaRef, onPointerDown, dragging } = useColorArea((offset, rect) => {
    if (disabled) return;
    const { s, v } = pointToSaturationValue(rect, offset.x, offset.y);
    setHsva({ s, v });
  });
  const rootRef = useMergedRefs(areaRef, ref);

  function axisKey(axis: "s" | "v", event: ReactKeyboardEvent) {
    if (!event.shiftKey) return;
    const cur = axis === "s" ? hsva.s : hsva.v;
    let delta = 0;
    if (event.key === "ArrowUp" || event.key === "ArrowRight") delta = 10;
    else if (event.key === "ArrowDown" || event.key === "ArrowLeft") delta = -10;
    if (delta === 0) return;
    event.preventDefault();
    const next = Math.min(100, Math.max(0, cur + delta));
    setHsva(axis === "s" ? { s: next } : { v: next });
  }

  return (
    // biome-ignore lint/a11y/useSemanticElements: a 2D color surface is a labelled slider group, not a fieldset form group.
    <div
      data-focus-ring="within"
      ref={rootRef}
      data-control-ui="color-picker"
      data-control-family="color-picker"
      data-slot="area"
      data-disabled={disabled ? "true" : undefined}
      data-dragging={dragging ? "true" : undefined}
      role="group"
      aria-label="Saturation and brightness"
      onPointerDown={(event) => {
        onPointerDownProp?.(event);
        if (!disabled && !event.defaultPrevented) onPointerDown(event);
      }}
      className={cn("cui-color-picker group relative w-full touch-none select-none overflow-hidden", className)}
      style={style}
      {...props}
    >
      <span
        aria-hidden
        data-control-ui="color-picker"
        data-control-family="color-picker"
        data-slot="area-color"
        className="cui-color-picker absolute inset-0"
      >
        <span
          data-control-ui="color-picker"
          data-control-family="color-picker"
          data-slot="area-saturation"
          className="cui-color-picker absolute inset-0"
          style={{ backgroundColor: `hsl(${hsva.h} 100% 50%)` }}
        />
        <span
          data-control-ui="color-picker"
          data-control-family="color-picker"
          data-slot="area-brightness"
          className="cui-color-picker absolute inset-0"
        />
      </span>
      <input
        type="range"
        aria-label={saturationLabel}
        aria-valuetext={`${Math.round(hsva.s)}%`}
        dir="ltr"
        className="sr-only"
        min={0}
        max={100}
        step={1}
        value={Math.round(hsva.s)}
        disabled={disabled}
        onChange={(event) => setHsva({ s: Number(event.target.value) })}
        onKeyDown={(event) => axisKey("s", event)}
      />
      <input
        type="range"
        aria-label={brightnessLabel}
        aria-valuetext={`${Math.round(hsva.v)}%`}
        dir="ltr"
        className="sr-only"
        min={0}
        max={100}
        step={1}
        value={Math.round(hsva.v)}
        disabled={disabled}
        onChange={(event) => setHsva({ v: Number(event.target.value) })}
        onKeyDown={(event) => axisKey("v", event)}
      />
      {children ?? <ColorPickerAreaThumb />}
    </div>
  );
}

export function ColorPickerAreaThumb({ className, style, ...props }: ColorPickerAreaThumbProps) {
  const { hsva } = useColorPicker();
  return (
    <div
      data-control-ui="color-picker"
      data-control-family="color-picker"
      data-slot="area-thumb"
      aria-hidden
      className={cn("cui-color-picker pointer-events-none absolute -translate-x-1/2 -translate-y-1/2", className)}
      style={{ ...style, left: `${hsva.s}%`, top: `${100 - hsva.v}%` }}
      {...props}
    />
  );
}

export function ColorPickerWheel({
  className,
  style,
  children,
  ref,
  hueLabel = "Wheel hue",
  saturationLabel = "Wheel saturation",
  onPointerDown: onPointerDownProp,
  ...props
}: ColorPickerWheelProps) {
  const { hsva, setHsva, disabled } = useColorPicker();
  const { areaRef, onPointerDown, dragging } = useColorArea((offset, rect) => {
    if (disabled) return;
    const { h, s } = pointToHueSat(rect, offset.x, offset.y);
    setHsva({ h, s });
  });
  const rootRef = useMergedRefs(areaRef, ref);
  const wheelStyle: CSSProperties & Record<"--_color-picker-wheel-shade", string> = {
    ...style,
    "--_color-picker-wheel-shade": String(1 - hsva.v / 100),
  };
  return (
    // biome-ignore lint/a11y/useSemanticElements: a 2D color surface is a labelled slider group, not a fieldset form group.
    <div
      data-focus-ring="within"
      ref={rootRef}
      data-control-ui="color-picker"
      data-control-family="color-picker"
      data-slot="wheel"
      data-disabled={disabled ? "true" : undefined}
      data-dragging={dragging ? "true" : undefined}
      role="group"
      aria-label="Color wheel"
      onPointerDown={(event) => {
        onPointerDownProp?.(event);
        if (!disabled && !event.defaultPrevented) onPointerDown(event);
      }}
      className={cn("cui-color-picker group relative aspect-square w-full touch-none select-none", className)}
      style={wheelStyle}
      {...props}
    >
      {children ?? <ColorPickerWheelThumb />}
      <input
        type="range"
        aria-label={hueLabel}
        aria-valuetext={`${Math.round(hsva.h)}°`}
        className="sr-only"
        min={0}
        max={360}
        step={1}
        value={Math.round(hsva.h)}
        disabled={disabled}
        onChange={(event) => setHsva({ h: Number(event.target.value) })}
      />
      <input
        type="range"
        aria-label={saturationLabel}
        aria-valuetext={`${Math.round(hsva.s)}%`}
        className="sr-only"
        min={0}
        max={100}
        step={1}
        value={Math.round(hsva.s)}
        disabled={disabled}
        onChange={(event) => setHsva({ s: Number(event.target.value) })}
      />
    </div>
  );
}

export function ColorPickerWheelThumb({ className, style, ...props }: ColorPickerWheelThumbProps) {
  const { hsva } = useColorPicker();
  const radius = (hsva.s / 100) * 50;
  const angle = (hsva.h * Math.PI) / 180;
  return (
    <div
      data-control-ui="color-picker"
      data-control-family="color-picker"
      data-slot="wheel-thumb"
      aria-hidden
      className={cn("cui-color-picker pointer-events-none absolute -translate-x-1/2 -translate-y-1/2", className)}
      style={{ ...style, left: `${50 + radius * Math.cos(angle)}%`, top: `${50 + radius * Math.sin(angle)}%` }}
      {...props}
    />
  );
}
