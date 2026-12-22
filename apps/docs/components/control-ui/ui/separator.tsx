import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import type { ComponentProps, CSSProperties } from "react";
import type { SeparatorKnobStyle } from "@/components/control-ui/knob-contracts/separator-knobs";
import { cn, stateClassName } from "@/components/control-ui/lib/cn";

export type SeparatorProps = Omit<ComponentProps<typeof SeparatorPrimitive>, "style"> & { style?: CSSProperties & SeparatorKnobStyle };

// axis comes straight from prop, never data-attribute, so no skin can break it
export function Separator({ className, orientation = "horizontal", ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive
      data-control-ui="separator"
      data-control-family="separator"
      data-slot="root"
      orientation={orientation}
      className={stateClassName(cn("cui-separator shrink-0", orientation === "vertical" ? "h-full w-px" : "h-px w-full"), className)}
      {...props}
    />
  );
}
