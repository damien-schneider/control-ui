"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import type { ComponentProps, CSSProperties } from "react";
import type { ChoiceKnobStyle } from "@/components/control-ui/knob-contracts/choice-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import type { SkinIconProps } from "@/components/control-ui/skin";
import { useSkinIcon } from "@/components/control-ui/skin-provider";

export type CheckboxProps = Omit<ComponentProps<typeof CheckboxPrimitive.Root>, "className" | "style" | "children"> & {
  className?: string;
  style?: CSSProperties & ChoiceKnobStyle;
};

// tick and dash swap on Root's data-indeterminate in pure CSS.
export function Checkbox({ className, ...props }: CheckboxProps) {
  const TickGlyph = useSkinIcon("check", CheckboxTickIcon);
  const DashGlyph = useSkinIcon("minus", CheckboxDashIcon);
  return (
    <CheckboxPrimitive.Root
      data-control-ui="checkbox"
      data-choice-kind="checkbox"
      data-control-family="choice"
      data-slot="root"
      className={cn("cui-choice group/checkbox relative inline-flex shrink-0 items-center justify-center", className)}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-control-ui="checkbox"
        data-control-family="choice"
        data-choice-kind="checkbox"
        data-slot="indicator"
        className="cui-choice flex items-center justify-center data-[unchecked]:hidden"
      >
        {/* tick (default) and dash (indeterminate) both mount; Root's data-indeterminate toggles which shows */}
        <TickGlyph className="size-full group-data-[indeterminate]/checkbox:hidden" aria-hidden="true" />
        <DashGlyph className="hidden size-full group-data-[indeterminate]/checkbox:block" aria-hidden="true" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

function CheckboxTickIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M2.5 6.5 5 9l4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckboxDashIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M2.75 6h6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
