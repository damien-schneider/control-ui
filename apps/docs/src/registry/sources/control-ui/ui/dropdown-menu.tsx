"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps, CSSProperties } from "react";
import { isValidElement } from "react";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { ButtonKnobStyle } from "@/components/control-ui/knob-contracts/button-knobs";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { popupItemFocusProps } from "@/components/control-ui/lib/popup-item-focus";
import {
  MenuCheckGlyph,
  type MenuPartProps,
  type MenuPlacementProps,
  MenuPositioner,
  MenuSubmenuGlyph,
} from "@/components/control-ui/menu-parts";
import { type PopupItemTone, popupItemStructureClasses } from "@/components/control-ui/surface-variants";

export type DropdownMenuProps<Payload = unknown> = MenuPrimitive.Root.Props<Payload>;

export type DropdownMenuHandle<Payload = unknown> = MenuPrimitive.Handle<Payload>;

export const createDropdownMenuHandle = MenuPrimitive.createHandle;

export const dropdownMenuTriggerVariants = ["surface", "ghost", "solid"] as const;

export type DropdownMenuTriggerVariant = (typeof dropdownMenuTriggerVariants)[number];

export type DropdownMenuTriggerProps<Payload = unknown> = Omit<ComponentProps<"button">, "style"> &
  Pick<MenuPrimitive.Trigger.Props<Payload>, "nativeButton" | "render" | "handle" | "payload" | "openOnHover" | "delay" | "closeDelay"> & {
    style?: CSSProperties & ButtonKnobStyle;
  } & {
    size?: ControlSize;
    iconOnly?: boolean;
    variant?: DropdownMenuTriggerVariant;
  };

export type DropdownMenuContentProps = MenuPartProps<MenuPrimitive.Popup.Props> & MenuPlacementProps;

export type DropdownMenuItemProps = MenuPartProps<MenuPrimitive.Item.Props> & { tone?: PopupItemTone; inset?: boolean };
export type DropdownMenuGroupProps = MenuPartProps<MenuPrimitive.Group.Props>;
export type DropdownMenuCheckboxItemProps = MenuPartProps<MenuPrimitive.CheckboxItem.Props>;
export type DropdownMenuRadioGroupProps = MenuPartProps<MenuPrimitive.RadioGroup.Props>;
export type DropdownMenuRadioItemProps = MenuPartProps<MenuPrimitive.RadioItem.Props>;
export type DropdownMenuSubProps = MenuPrimitive.SubmenuRoot.Props;
export type DropdownMenuSubTriggerProps = MenuPartProps<MenuPrimitive.SubmenuTrigger.Props> & { inset?: boolean };
export type DropdownMenuSubContentProps = DropdownMenuContentProps;
export type DropdownMenuShortcutProps = MenuPartProps<ComponentProps<"span">>;

export type DropdownMenuSeparatorProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type DropdownMenuLabelProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle; inset?: boolean };

export function DropdownMenu<Payload>({ children, ...props }: DropdownMenuProps<Payload>) {
  return <MenuPrimitive.Root {...props}>{children}</MenuPrimitive.Root>;
}

function explicitAppearance({ size, variant, iconOnly }: Pick<DropdownMenuTriggerProps, "size" | "variant" | "iconOnly">) {
  const attributes: Partial<Record<"data-size" | "data-variant" | "data-icon-only", string>> = {};
  if (size) attributes["data-size"] = size;
  if (variant) attributes["data-variant"] = variant;
  if (iconOnly) attributes["data-icon-only"] = "true";
  return attributes;
}

export function DropdownMenuTrigger<Payload>({ size, iconOnly, variant, className, ...props }: DropdownMenuTriggerProps<Payload>) {
  const rendersComponent = props.render !== undefined && !(isValidElement(props.render) && typeof props.render.type === "string");
  if (rendersComponent) {
    return (
      <MenuPrimitive.Trigger
        data-control-ui="dropdown-menu"
        data-slot="trigger"
        {...explicitAppearance({ size, variant, iconOnly })}
        className={className}
        {...props}
      />
    );
  }
  return (
    <MenuPrimitive.Trigger
      data-control-ui="dropdown-menu"
      data-control-family="button"
      data-slot="trigger"
      data-control="true"
      data-size={size ?? "sm"}
      data-icon-only={iconOnly ? "true" : undefined}
      data-variant={variant ?? "surface"}
      data-tone="neutral"
      data-shape="default"
      className={cn("cui-button relative isolate inline-flex shrink-0 items-center justify-center overflow-visible", className)}
      {...props}
    />
  );
}

// Base UI never moves a menu off its side's axis, which leaves one beside a full-width trigger off a phone's screen.
const besideTriggerCollisionAvoidance: MenuPlacementProps["collisionAvoidance"] = { fallbackAxisSide: "end" };

export function DropdownMenuContent({
  className,
  side,
  sideOffset = 6,
  align = "start",
  alignOffset,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance = side === undefined || side === "top" || side === "bottom" ? undefined : besideTriggerCollisionAvoidance,
  ...props
}: DropdownMenuContentProps) {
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
        data-control-ui="dropdown-menu"
        data-slot="content"
        data-surface="floating"
        data-control-family="popup"
        data-popup-part="list-surface"
        className={cn("cui-popup min-w-[min(max(11rem,var(--anchor-width)),var(--available-width,100vw))]", className)}
        {...props}
      />
    </MenuPositioner>
  );
}

export function DropdownMenuItem({ tone = "neutral", inset, className, ...props }: DropdownMenuItemProps) {
  return (
    <MenuPrimitive.Item
      data-control-ui="dropdown-menu"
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

export function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <MenuPrimitive.Separator
      data-control-ui="dropdown-menu"
      data-slot="separator"
      data-control-family="popup"
      data-popup-part="separator"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function DropdownMenuLabel({ inset, className, ...props }: DropdownMenuLabelProps) {
  return (
    <MenuPrimitive.GroupLabel
      data-control-ui="dropdown-menu"
      data-slot="label"
      data-control-family="popup"
      data-popup-part="label"
      data-inset={inset ? "true" : undefined}
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function DropdownMenuPortal(props: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal {...props} />;
}

export function DropdownMenuGroup({ className, ...props }: DropdownMenuGroupProps) {
  return (
    <MenuPrimitive.Group
      data-control-ui="dropdown-menu"
      data-control-family="popup"
      data-slot="group"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function DropdownMenuCheckboxItem({ className, children, ...props }: DropdownMenuCheckboxItemProps) {
  return (
    <MenuPrimitive.CheckboxItem
      data-control-ui="dropdown-menu"
      data-control-family="popup"
      data-popup-part="item"
      data-slot="checkbox-item"
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <MenuPrimitive.CheckboxItemIndicator
        data-control-ui="dropdown-menu"
        data-control-family="popup"
        className="cui-popup"
        data-slot="item-indicator"
      >
        <MenuCheckGlyph />
      </MenuPrimitive.CheckboxItemIndicator>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

export function DropdownMenuRadioGroup({ className, ...props }: DropdownMenuRadioGroupProps) {
  return (
    <MenuPrimitive.RadioGroup
      data-control-ui="dropdown-menu"
      data-control-family="popup"
      data-slot="radio-group"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function DropdownMenuRadioItem({ className, children, value, ...props }: DropdownMenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      value={value}
      data-control-ui="dropdown-menu"
      data-control-family="popup"
      data-popup-part="item"
      data-slot="radio-item"
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <MenuPrimitive.RadioItemIndicator
        data-control-ui="dropdown-menu"
        data-control-family="popup"
        className="cui-popup"
        data-slot="item-indicator"
      >
        <MenuCheckGlyph />
      </MenuPrimitive.RadioItemIndicator>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

export function DropdownMenuSub(props: DropdownMenuSubProps) {
  return <MenuPrimitive.SubmenuRoot {...props} />;
}

export function DropdownMenuSubTrigger({ inset, className, children, ...props }: DropdownMenuSubTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-control-ui="dropdown-menu"
      data-control-family="popup"
      data-popup-part="item"
      data-slot="sub-trigger"
      data-inset={inset ? "true" : undefined}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...props}
    >
      {children}
      <span
        data-control-ui="dropdown-menu"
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

export function DropdownMenuSubContent(props: DropdownMenuSubContentProps) {
  return <DropdownMenuContent data-control-ui="dropdown-menu" data-slot="sub-content" sideOffset={0} alignOffset={-3} {...props} />;
}

export function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  return (
    <span
      data-control-ui="dropdown-menu"
      data-control-family="popup"
      data-popup-part="shortcut"
      data-slot="shortcut"
      className={cn("cui-popup", className)}
      aria-hidden="true"
      {...props}
    />
  );
}
