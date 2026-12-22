"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import type { CSSProperties, ReactNode } from "react";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { type SkinIconProps, skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin, useSkinIcon } from "@/components/control-ui/skin-provider";

export type MenuPartProps<PrimitiveProps> = Omit<PrimitiveProps, "className" | "style"> & {
  className?: string;
  style?: CSSProperties & PopupKnobStyle;
};

export type MenuPlacementProps = Pick<
  MenuPrimitive.Positioner.Props,
  "side" | "sideOffset" | "align" | "alignOffset" | "anchor" | "collisionBoundary" | "collisionPadding" | "collisionAvoidance"
>;

/** The portal and positioner of every menu popup, scoped to the active skin. */
export function MenuPositioner({ children, ...placement }: MenuPlacementProps & { children: ReactNode }) {
  const skin = useSkin();
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner {...skinScopeAttributes(skin)} className="z-(--z-popup)" {...placement}>
        {children}
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function CheckFallback(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M2.5 6.5 5 9l4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuCheckGlyph(props: SkinIconProps) {
  const CheckGlyph = useSkinIcon("check", CheckFallback);
  return <CheckGlyph className="size-3" aria-hidden="true" {...props} />;
}

function ChevronRightFallback(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M4.5 2.5 8 6 4.5 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuSubmenuGlyph(props: SkinIconProps) {
  const ChevronGlyph = useSkinIcon("chevronRight", ChevronRightFallback);
  return <ChevronGlyph {...props} />;
}
