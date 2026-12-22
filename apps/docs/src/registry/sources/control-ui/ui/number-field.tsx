"use client";

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import type { ComponentProps, CSSProperties, Ref } from "react";
import { createContext, useContext } from "react";
import { knobOverrides } from "@/components/control-ui/control-props";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { FieldKnobStyle } from "@/components/control-ui/knob-contracts/field-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import type { SkinIconProps } from "@/components/control-ui/skin";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { useInputGroupControlRef, useIsInsideInputGroup } from "@/components/control-ui/ui/input-group";

export type NumberFieldChangeReason =
  | "input-change"
  | "input-clear"
  | "input-blur"
  | "input-paste"
  | "keyboard"
  | "increment-press"
  | "decrement-press"
  | "wheel"
  | "scrub"
  | "none";

export type NumberFieldChangeEventDetails = {
  reason: NumberFieldChangeReason;
  event: Event;
  cancel?: () => void;
  allowPropagation?: () => void;
  isCanceled?: boolean;
  isPropagationAllowed?: boolean;
  trigger?: Element | undefined;
};

export type NumberFieldProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange" | "style"> & {
  size?: ControlSize;
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null, eventDetails: NumberFieldChangeEventDetails) => void;
  onValueCommitted?: (value: number | null, eventDetails: NumberFieldChangeEventDetails) => void;
  min?: number;
  max?: number;
  step?: number;
  smallStep?: number;
  largeStep?: number;
  snapOnStep?: boolean;
  allowOutOfRange?: boolean;
  allowWheelScrub?: boolean;
  format?: Intl.NumberFormatOptions;
  locale?: Intl.LocalesArgument;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
  form?: string;
  inputRef?: Ref<HTMLInputElement>;
  style?: CSSProperties & FieldKnobStyle;
};

export type NumberFieldGroupProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & FieldKnobStyle };

export type NumberFieldInputProps = Omit<ComponentProps<"input">, "style"> & { style?: CSSProperties & FieldKnobStyle };

export type NumberFieldIncrementProps = ComponentProps<"button"> & { nativeButton?: boolean } & { style?: CSSProperties & FieldKnobStyle };

export type NumberFieldDecrementProps = ComponentProps<"button"> & { nativeButton?: boolean } & { style?: CSSProperties & FieldKnobStyle };

export type NumberFieldScrubAreaProps = ComponentProps<"span"> & {
  direction?: "horizontal" | "vertical";
  pixelSensitivity?: number;
  teleportDistance?: number;
} & { style?: CSSProperties & FieldKnobStyle };

// Group carries surface and Input stays transparent, so stepper and field fuse into one joined segment.
// `size` and the knobs live on Root and reach Group through context, so one prop restyles whole unit.
const NumberFieldContext = createContext<{ size: ControlSize; knobs?: CSSProperties }>({ size: "md" });

export function NumberField({ size = "md", value, defaultValue, className, style, children, ...props }: NumberFieldProps) {
  return (
    <NumberFieldContext.Provider value={{ size, knobs: knobOverrides(style) }}>
      {/* explicit, never spread — Base UI decides controlled-ness from value !== undefined on first render */}
      <NumberFieldPrimitive.Root
        data-control-ui="number-field"
        data-control-family="field"
        data-field-kind="number-field"
        data-slot="root"
        value={value}
        defaultValue={defaultValue}
        className={cn("cui-field flex flex-col items-start gap-1.5", className)}
        style={style}
        {...props}
      >
        {children}
      </NumberFieldPrimitive.Root>
    </NumberFieldContext.Provider>
  );
}

export function NumberFieldGroup({ className, style, children, ...props }: NumberFieldGroupProps) {
  const { size, knobs } = useContext(NumberFieldContext);
  const insideInputGroup = useIsInsideInputGroup();
  return (
    <NumberFieldPrimitive.Group
      data-control-ui="number-field"
      data-field-kind="number-field"
      data-slot="group"
      data-control={insideInputGroup ? undefined : "true"}
      data-control-family="field"
      data-size={insideInputGroup ? undefined : size}
      className={cn("cui-field inline-flex items-stretch overflow-hidden", className)}
      style={{ ...knobs, ...style }}
      {...props}
    >
      {children}
    </NumberFieldPrimitive.Group>
  );
}

export function NumberFieldInput({ ref, className, ...props }: NumberFieldInputProps) {
  const groupControlRef = useInputGroupControlRef(ref);
  return (
    <NumberFieldPrimitive.Input
      ref={groupControlRef}
      data-control-ui="number-field"
      data-control-family="field"
      data-field-kind="number-field"
      data-slot="input"
      className={cn("cui-field h-full min-w-0 flex-1", className)}
      {...props}
    />
  );
}

export function NumberFieldDecrement({ className, children, ...props }: NumberFieldDecrementProps) {
  const MinusGlyph = useSkinIcon("minus", NumberFieldMinusIcon);
  return (
    <NumberFieldPrimitive.Decrement
      data-control-ui="number-field"
      data-control-family="field"
      data-field-kind="number-field"
      data-slot="decrement"
      aria-label="Decrease"
      className={cn(
        "cui-field flex aspect-square h-full shrink-0 select-none items-center justify-center data-[readonly]:pointer-events-none",
        className,
      )}
      {...props}
    >
      {children ?? <MinusGlyph aria-hidden="true" />}
    </NumberFieldPrimitive.Decrement>
  );
}

export function NumberFieldIncrement({ className, children, ...props }: NumberFieldIncrementProps) {
  const PlusGlyph = useSkinIcon("plus", NumberFieldPlusIcon);
  return (
    <NumberFieldPrimitive.Increment
      data-control-ui="number-field"
      data-control-family="field"
      data-field-kind="number-field"
      data-slot="increment"
      aria-label="Increase"
      className={cn(
        "cui-field flex aspect-square h-full shrink-0 select-none items-center justify-center data-[readonly]:pointer-events-none",
        className,
      )}
      {...props}
    >
      {children ?? <PlusGlyph aria-hidden="true" />}
    </NumberFieldPrimitive.Increment>
  );
}

// drag-to-change affordance: wrap the field's label, or place inside Group as a prefix icon or suffix unit
export function NumberFieldScrubArea({ className, children, direction = "horizontal", ...props }: NumberFieldScrubAreaProps) {
  const vertical = direction === "vertical";
  return (
    <NumberFieldPrimitive.ScrubArea
      data-control-ui="number-field"
      data-control-family="field"
      data-field-kind="number-field"
      data-slot="scrub-area"
      direction={direction}
      className={cn(
        "cui-field inline-flex max-w-full shrink-0 select-none items-center [&>svg]:shrink-0",
        vertical ? "cursor-ns-resize" : "cursor-ew-resize",
        className,
      )}
      {...props}
    >
      {children}
      <NumberFieldPrimitive.ScrubAreaCursor
        data-control-ui="number-field"
        data-control-family="field"
        className="cui-field"
        data-field-kind="number-field"
        data-slot="scrub-cursor"
      >
        <CursorGrowIcon vertical={vertical} />
      </NumberFieldPrimitive.ScrubAreaCursor>
    </NumberFieldPrimitive.ScrubArea>
  );
}

function NumberFieldMinusIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M3 8h10" />
    </svg>
  );
}

function NumberFieldPlusIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

function CursorGrowIcon({ vertical }: { vertical: boolean }) {
  return (
    <svg
      data-control-ui="number-field"
      data-field-kind="number-field"
      data-control-family="field"
      data-slot="drag-icon"
      width="26"
      height="14"
      viewBox="0 0 24 14"
      fill="currentColor"
      className={cn("cui-field", vertical ? "block rotate-90" : "block")}
      aria-hidden="true"
    >
      <path d="M19.5 5.5 6.5 5.52V2L1 7l5.5 5V8.5h13V12L25 7l-5.5-5v3.5Z" />
    </svg>
  );
}
