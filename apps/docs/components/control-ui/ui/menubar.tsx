"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps, CSSProperties } from "react";
import type { ButtonKnobStyle } from "@/components/control-ui/knob-contracts/button-knobs";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { popupItemFocusProps } from "@/components/control-ui/lib/popup-item-focus";
import {
  MenuCheckGlyph,
  type MenuPartProps,
  type MenuPlacementProps,
  MenuPositioner,
  MenuSubmenuGlyph,
} from "@/components/control-ui/menu-parts";
import { type PopupItemTone, popupItemStructureClasses } from "@/components/control-ui/surface-variants";

export type MenubarProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle } & {
  modal?: boolean;
  loopFocus?: boolean;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
};

export type MenubarMenuProps = MenuPrimitive.Root.Props;

export type MenubarTriggerProps = Omit<ComponentProps<"button">, "style"> &
  Pick<MenuPrimitive.Trigger.Props<unknown>, "nativeButton" | "render"> & { style?: CSSProperties & ButtonKnobStyle };

export type MenubarContentProps = MenuPartProps<MenuPrimitive.Popup.Props> & MenuPlacementProps;

export type MenubarGroupProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export type MenubarItemProps = MenuPartProps<MenuPrimitive.Item.Props> & { tone?: PopupItemTone; inset?: boolean };

export type MenubarCheckboxItemProps = MenuPartProps<MenuPrimitive.CheckboxItem.Props>;
export type MenubarRadioGroupProps = MenuPartProps<MenuPrimitive.RadioGroup.Props>;
export type MenubarRadioItemProps = MenuPartProps<MenuPrimitive.RadioItem.Props>;

export type MenubarSeparatorProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type MenubarLabelProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle } & {
  inset?: boolean;
};

export type MenubarShortcutProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type MenubarSubProps = MenuPrimitive.SubmenuRoot.Props;

export type MenubarSubTriggerProps = MenuPartProps<MenuPrimitive.SubmenuTrigger.Props> & { inset?: boolean };

export type MenubarSubContentProps = MenubarContentProps;

const popupClasses = "min-w-[11rem]";

export function Menubar({ className, ref, ...props }: MenubarProps) {
  const groupRef = useMergedRefs(keepRingOnKeyboardFocus, ref);
  return (
    <MenubarPrimitive
      ref={groupRef}
      data-control-ui="menubar"
      data-popup-kind="menubar"
      data-slot="root"
      data-control-family="popup"
      data-popup-part="bar"
      className={cn("cui-popup inline-flex items-center", className)}
      {...props}
    />
  );
}

export function MenubarMenu(props: MenubarMenuProps) {
  return <MenuPrimitive.Root {...props} />;
}

export function MenubarTrigger({ className, ...props }: MenubarTriggerProps) {
  return (
    <MenuPrimitive.Trigger
      data-control-ui="menubar"
      data-control-family="button"
      data-slot="trigger"
      data-control="true"
      data-cursor="default"
      data-size="sm"
      data-variant="ghost"
      data-tone="neutral"
      data-shape="default"
      className={cn("cui-button inline-flex select-none items-center", className)}
      {...props}
    />
  );
}

export function MenubarContent({
  className,
  side,
  sideOffset = 6,
  align = "start",
  alignOffset,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  ...props
}: MenubarContentProps) {
  return (
    <MenuPositioner
      side={side}
      align={align}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      anchor={anchor}
      collisionBoundary={collisionBoundary}
      collisionPadding={collisionPadding}
      collisionAvoidance={collisionAvoidance}
    >
      <MenuPrimitive.Popup
        data-control-ui="menubar"
        data-popup-kind="menubar"
        data-slot="content"
        data-surface="floating"
        data-control-family="popup"
        data-popup-part="list-surface"
        className={cn("cui-popup", popupClasses, className)}
        {...props}
      />
    </MenuPositioner>
  );
}

export function MenubarGroup({ className, ...props }: MenubarGroupProps) {
  return (
    <MenuPrimitive.Group
      data-control-ui="menubar"
      data-control-family="popup"
      data-popup-kind="menubar"
      data-slot="group"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function MenubarItem({ tone = "neutral", inset, className, ...props }: MenubarItemProps) {
  return (
    <MenuPrimitive.Item
      data-control-ui="menubar"
      data-popup-kind="menubar"
      data-slot="item"
      data-control-family="popup"
      data-popup-part="item"
      data-tone={tone}
      data-inset={inset ? "true" : undefined}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    />
  );
}

export function MenubarCheckboxItem({ className, children, ...props }: MenubarCheckboxItemProps) {
  return (
    <MenuPrimitive.CheckboxItem
      data-control-ui="menubar"
      data-popup-kind="menubar"
      data-slot="checkbox-item"
      data-control-family="popup"
      data-popup-part="item"
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <MenuPrimitive.CheckboxItemIndicator
        data-control-ui="menubar"
        data-control-family="popup"
        className="cui-popup"
        data-popup-kind="menubar"
        data-slot="item-indicator"
      >
        <MenuCheckGlyph />
      </MenuPrimitive.CheckboxItemIndicator>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

export function MenubarRadioGroup({ className, ...props }: MenubarRadioGroupProps) {
  return (
    <MenuPrimitive.RadioGroup
      data-control-ui="menubar"
      data-control-family="popup"
      data-popup-kind="menubar"
      data-slot="radio-group"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function MenubarRadioItem({ className, children, value, ...props }: MenubarRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      value={value}
      data-control-ui="menubar"
      data-popup-kind="menubar"
      data-slot="radio-item"
      data-control-family="popup"
      data-popup-part="item"
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <MenuPrimitive.RadioItemIndicator
        data-control-ui="menubar"
        data-control-family="popup"
        className="cui-popup"
        data-popup-kind="menubar"
        data-slot="item-indicator"
      >
        <MenuCheckGlyph />
      </MenuPrimitive.RadioItemIndicator>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

export function MenubarLabel({ className, inset = false, ...props }: MenubarLabelProps) {
  return (
    <MenuPrimitive.GroupLabel
      data-control-ui="menubar"
      data-popup-kind="menubar"
      data-slot="label"
      data-control-family="popup"
      data-popup-part="label"
      data-inset={inset || undefined}
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function MenubarSeparator({ className, ...props }: MenubarSeparatorProps) {
  return (
    <MenuPrimitive.Separator
      data-control-ui="menubar"
      data-popup-kind="menubar"
      data-slot="separator"
      data-control-family="popup"
      data-popup-part="separator"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function MenubarShortcut({ className, ...props }: MenubarShortcutProps) {
  return (
    <span
      data-control-ui="menubar"
      data-popup-kind="menubar"
      data-slot="shortcut"
      data-control-family="popup"
      data-popup-part="shortcut"
      aria-hidden="true"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function MenubarSub(props: MenubarSubProps) {
  return <MenuPrimitive.SubmenuRoot {...props} />;
}

export function MenubarSubTrigger({ className, inset = false, children, ...props }: MenubarSubTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-control-ui="menubar"
      data-popup-kind="menubar"
      data-slot="sub-trigger"
      data-control-family="popup"
      data-popup-part="item"
      data-inset={inset || undefined}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...props}
    >
      {children}
      <span
        data-control-ui="menubar"
        data-popup-kind="menubar"
        data-control-family="popup"
        className="cui-popup"
        data-slot="sub-trigger-indicator"
        data-icon-dir="inline"
        aria-hidden="true"
      >
        <MenuSubmenuGlyph />
      </span>
    </MenuPrimitive.SubmenuTrigger>
  );
}

export function MenubarSubContent({
  className,
  side,
  sideOffset = -4,
  align = "start",
  alignOffset = -5,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  ...props
}: MenubarSubContentProps) {
  return (
    <MenuPositioner
      side={side}
      align={align}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      anchor={anchor}
      collisionBoundary={collisionBoundary}
      collisionPadding={collisionPadding}
      collisionAvoidance={collisionAvoidance}
    >
      <MenuPrimitive.Popup
        data-control-ui="menubar"
        data-popup-kind="menubar"
        data-slot="sub-content"
        data-surface="floating"
        data-control-family="popup"
        data-popup-part="list-surface"
        className={cn("cui-popup", popupClasses, className)}
        {...props}
      />
    </MenuPositioner>
  );
}
