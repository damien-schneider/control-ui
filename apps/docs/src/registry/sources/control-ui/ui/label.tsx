import type { ComponentProps, CSSProperties } from "react";
import type { LabelKnobStyle } from "@/components/control-ui/knob-contracts/label-knobs";
import { cn } from "@/components/control-ui/lib/cn";

export type LabelProps = Omit<ComponentProps<"label">, "style"> & { style?: CSSProperties & LabelKnobStyle };

export function Label({ htmlFor, className, children, ...props }: LabelProps) {
  return (
    <label
      {...props}
      htmlFor={htmlFor}
      data-control-ui="label"
      data-control-family="label"
      data-slot="root"
      className={cn("cui-label", className)}
    >
      {children}
    </label>
  );
}
