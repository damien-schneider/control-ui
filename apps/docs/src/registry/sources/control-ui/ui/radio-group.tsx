"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { type ComponentProps, type CSSProperties, createContext, type Ref, use } from "react";
import { type ControlledChoice, type HoverIndicator, knobOverrides } from "@/components/control-ui/control-props";
import { TrackHighlight } from "@/components/control-ui/extensions/track-highlight";
import type { ChoiceKnobStyle } from "@/components/control-ui/knob-contracts/choice-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { useSkin } from "@/components/control-ui/skin-provider";

export type RadioGroupProps<TValue extends string = string> = Omit<ComponentProps<"div">, "defaultValue" | "onChange"> &
  ControlledChoice<TValue> & {
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    name?: string;
    form?: string;
    inputRef?: Ref<HTMLInputElement>;
    orientation?: "horizontal" | "vertical";
    indicator?: HoverIndicator;
  } & { style?: CSSProperties & ChoiceKnobStyle };

export type RadioProps = Omit<RadioPrimitive.Root.Props<string>, "className" | "style" | "children"> & {
  className?: string;
  style?: CSSProperties & ChoiceKnobStyle;
};

const RadioGroupKnobContext = createContext<CSSProperties | undefined>(undefined);

// `orientation` is visual only — Base UI owns roving focus on both axes and exposes no such prop.
export function RadioGroup<TValue extends string = string>({
  className,
  orientation = "vertical",
  indicator,
  style,
  children,
  ref,
  ...props
}: RadioGroupProps<TValue>) {
  const groupRef = useMergedRefs(keepRingOnKeyboardFocus, ref);
  const skin = useSkin();
  const resolvedIndicator = indicator ?? skin.indicators?.["radio-group"] ?? "none";
  return (
    <RadioGroupPrimitive<TValue>
      ref={groupRef}
      data-control-ui="radio-group"
      data-control-family="choice"
      data-choice-kind="radio-group"
      data-slot="root"
      data-orientation={orientation}
      data-track={resolvedIndicator}
      className={cn(
        "cui-choice flex data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col data-[track=hover]:relative data-[track=hover]:isolate",
        className,
      )}
      style={style}
      {...props}
    >
      <RadioGroupKnobContext value={knobOverrides(style)}>{children}</RadioGroupKnobContext>
      {resolvedIndicator === "hover" ? <TrackHighlight /> : null}
    </RadioGroupPrimitive>
  );
}

export function Radio({ className, style, ...props }: RadioProps) {
  const groupKnobs = use(RadioGroupKnobContext);
  return (
    <RadioPrimitive.Root
      data-control-ui="radio-group"
      data-choice-kind="radio-group"
      data-slot="item"
      data-control-family="choice"
      className={cn("cui-choice group/radio relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ ...groupKnobs, ...style }}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-control-ui="radio-group"
        data-control-family="choice"
        data-choice-kind="radio-group"
        data-slot="indicator"
        className="cui-choice data-[unchecked]:hidden"
      />
    </RadioPrimitive.Root>
  );
}

export function RadioGroupItem({ className, htmlFor, children, ...props }: ComponentProps<"label">) {
  return (
    <label
      htmlFor={htmlFor}
      data-control-ui="radio-group"
      data-control-family="choice"
      data-choice-kind="radio-group"
      data-slot="label"
      data-track-item=""
      className={cn("cui-choice flex items-start", className)}
      {...props}
    >
      {children}
    </label>
  );
}
