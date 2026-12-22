"use client";

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";
import type { ComponentProps, CSSProperties } from "react";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin } from "@/components/control-ui/skin-provider";

export type HoverCardProps<Payload = unknown> = PreviewCardPrimitive.Root.Props<Payload>;

export type HoverCardContentProps = Omit<ComponentProps<"div">, "style"> &
  Pick<
    PreviewCardPrimitive.Positioner.Props,
    "side" | "sideOffset" | "align" | "alignOffset" | "collisionBoundary" | "collisionPadding" | "collisionAvoidance"
  > & {
    /** Positions the card against this element instead of the trigger, for hover targets React does not render. */
    anchor?: PreviewCardPrimitive.Positioner.Props["anchor"];
    style?: CSSProperties & PopupKnobStyle;
  };

export function HoverCard<Payload>(props: HoverCardProps<Payload>) {
  return <PreviewCardPrimitive.Root {...props} />;
}

export type HoverCardTriggerProps = ComponentProps<typeof PreviewCardPrimitive.Trigger> & { style?: CSSProperties & PopupKnobStyle };

export function HoverCardTrigger({ className, ...props }: HoverCardTriggerProps) {
  return (
    // No family here: a control passed as `render` keeps its own, which its recipe is keyed on.
    <PreviewCardPrimitive.Trigger
      data-control-ui="hover-card"
      data-popup-kind="hover-card"
      data-slot="trigger"
      className={className}
      {...props}
    />
  );
}

export function HoverCardContent({
  className,
  children,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  ...props
}: HoverCardContentProps) {
  const skin = useSkin();
  return (
    <PreviewCardPrimitive.Portal>
      <PreviewCardPrimitive.Positioner
        data-control-ui="hover-card"
        data-popup-kind="hover-card"
        data-control-family="popup"
        data-slot="positioner"
        {...skinScopeAttributes(skin)}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        className="cui-popup z-(--z-popup)"
      >
        <PreviewCardPrimitive.Popup
          data-control-ui="hover-card"
          data-popup-kind="hover-card"
          data-control-family="popup"
          data-slot="content"
          data-surface="floating"
          data-popup-part="surface"
          className={cn("cui-popup w-64", className)}
          {...props}
        >
          {children}
        </PreviewCardPrimitive.Popup>
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  );
}
