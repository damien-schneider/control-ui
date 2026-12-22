"use client";

import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { RangeKnobStyle } from "@/components/control-ui/knob-contracts/range-knobs";
import { cn } from "@/components/control-ui/lib/cn";

export type MeterProps = Omit<
  ComponentProps<"div"> & {
    value: number;
    min?: number;
    max?: number;
    format?: Intl.NumberFormatOptions;
    getAriaValueText?: (formattedValue: string, value: number) => string;
    locale?: Intl.LocalesArgument;
  },
  "style"
> & { style?: CSSProperties & RangeKnobStyle };

export type MeterTrackProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & RangeKnobStyle };

export type MeterIndicatorProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & RangeKnobStyle };

export type MeterLabelProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & RangeKnobStyle };

export type MeterValueProps = Omit<
  Omit<ComponentProps<"span">, "children"> & {
    children?: ((formattedValue: string, value: number) => ReactNode) | null;
  },
  "style"
> & { style?: CSSProperties & RangeKnobStyle };

// value is required — role="meter" is static gauge, never indeterminate way Progress can be.
export function Meter({ className, ...props }: MeterProps) {
  return (
    <MeterPrimitive.Root
      data-control-ui="meter"
      data-range-kind="meter"
      data-slot="root"
      data-control-family="range"
      className={cn("cui-range flex w-full flex-col", className)}
      {...props}
    />
  );
}

export function MeterLabel({ className, ...props }: MeterLabelProps) {
  return (
    <MeterPrimitive.Label
      data-control-ui="meter"
      data-control-family="range"
      data-range-kind="meter"
      data-slot="label"
      className={cn("cui-range", className)}
      {...props}
    />
  );
}

export function MeterValue({ className, ...props }: MeterValueProps) {
  return (
    <MeterPrimitive.Value
      data-control-ui="meter"
      data-control-family="range"
      data-range-kind="meter"
      data-slot="value"
      className={cn("cui-range", className)}
      {...props}
    />
  );
}

export function MeterTrack({ className, ...props }: MeterTrackProps) {
  return (
    <MeterPrimitive.Track
      data-control-ui="meter"
      data-control-family="range"
      data-range-kind="meter"
      data-slot="track"
      className={cn("cui-range relative w-full overflow-hidden", className)}
      {...props}
    />
  );
}

export function MeterIndicator({ className, ...props }: MeterIndicatorProps) {
  return (
    <MeterPrimitive.Indicator
      data-control-ui="meter"
      data-control-family="range"
      data-range-kind="meter"
      data-slot="indicator"
      className={cn("cui-range", className)}
      {...props}
    />
  );
}
