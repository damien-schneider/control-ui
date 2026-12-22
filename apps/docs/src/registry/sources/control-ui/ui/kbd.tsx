import type { ComponentProps, CSSProperties } from "react";

import type { KbdKnobStyle } from "@/components/control-ui/knob-contracts/kbd-knobs";
import { cn } from "@/components/control-ui/lib/cn";

export const kbdVariants = ["default", "ghost"] as const;

export type KbdVariant = (typeof kbdVariants)[number];

export type KbdProps = Omit<ComponentProps<"kbd">, "style"> & { variant?: KbdVariant; style?: CSSProperties & KbdKnobStyle };

export function Kbd({ variant = "default", className, ...props }: KbdProps) {
  return (
    <kbd
      data-control-ui="kbd"
      data-control-family="kbd"
      data-slot="root"
      data-variant={variant}
      className={cn("cui-kbd inline-flex select-none items-center justify-center", className)}
      {...props}
    />
  );
}

export type KbdGroupProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & KbdKnobStyle };

export function KbdGroup({ className, ...props }: KbdGroupProps) {
  return (
    <span
      data-control-ui="kbd"
      data-control-family="kbd"
      data-slot="group"
      className={cn("cui-kbd inline-flex items-center", className)}
      {...props}
    />
  );
}
