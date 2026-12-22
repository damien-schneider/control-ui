"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps, CSSProperties } from "react";
import type { ControlledChoice } from "@/components/control-ui/control-props";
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

export type ContextMenuProps = ContextMenuPrimitive.Root.Props;

export type ContextMenuTriggerProps = ComponentProps<"div"> &
  Pick<ComponentProps<typeof ContextMenuPrimitive.Trigger>, "render"> & { style?: CSSProperties & PopupKnobStyle };

export type ContextMenuGroupProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export type ContextMenuContentProps = MenuPartProps<ContextMenuPrimitive.Popup.Props> & MenuPlacementProps;

export type ContextMenuItemProps = MenuPartProps<ContextMenuPrimitive.Item.Props> & { tone?: PopupItemTone; inset?: boolean };

export type ContextMenuCheckboxItemProps = MenuPartProps<ContextMenuPrimitive.CheckboxItem.Props>;

export type ContextMenuRadioGroupProps<TValue extends string = string> = ComponentProps<"div"> &
  Omit<ControlledChoice<TValue>, "defaultValue"> & { style?: CSSProperties & PopupKnobStyle };

export type ContextMenuRadioItemProps = MenuPartProps<Omit<ContextMenuPrimitive.RadioItem.Props, "value">> & { value: string };

export type ContextMenuLabelProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle } & {
  inset?: boolean;
};

export type ContextMenuSeparatorProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type ContextMenuShortcutProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type ContextMenuSubProps = ContextMenuPrimitive.SubmenuRoot.Props;

export type ContextMenuSubTriggerProps = MenuPartProps<ContextMenuPrimitive.SubmenuTrigger.Props> & { inset?: boolean };

export type ContextMenuSubContentProps = ContextMenuContentProps;

const popupClasses = "min-w-[10rem]";

export function ContextMenu(props: ContextMenuProps) {
  return <ContextMenuPrimitive.Root {...props} />;
}

export function ContextMenuTrigger({ className, ...props }: ContextMenuTriggerProps) {
  return (
    <ContextMenuPrimitive.Trigger
      data-control-ui="context-menu"
      data-control-family="popup"
      data-popup-kind="context-menu"
      data-slot="trigger"
      tabIndex={0}
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function ContextMenuPortal(props: ComponentProps<typeof ContextMenuPrimitive.Portal>) {
  return <ContextMenuPrimitive.Portal {...props} />;
}

export function ContextMenuGroup({ className, ...props }: ContextMenuGroupProps) {
  return (
    <ContextMenuPrimitive.Group
      data-control-ui="context-menu"
      data-control-family="popup"
      data-popup-kind="context-menu"
      data-slot="group"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function ContextMenuContent({
  className,
  side,
  sideOffset,
  align,
  alignOffset,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  ...props
}: ContextMenuContentProps) {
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
      <ContextMenuPrimitive.Popup
        data-control-ui="context-menu"
        data-popup-kind="context-menu"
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

export function ContextMenuItem({ className, inset = false, tone = "neutral", ...props }: ContextMenuItemProps) {
  return (
    <ContextMenuPrimitive.Item
      data-control-ui="context-menu"
      data-popup-kind="context-menu"
      data-slot="item"
      data-control-family="popup"
      data-popup-part="item"
      data-tone={tone}
      data-inset={inset || undefined}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    />
  );
}

export function ContextMenuCheckboxItem({ className, children, ...props }: ContextMenuCheckboxItemProps) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-control-ui="context-menu"
      data-popup-kind="context-menu"
      data-slot="checkbox-item"
      data-control-family="popup"
      data-popup-part="item"
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <ContextMenuPrimitive.CheckboxItemIndicator
        data-control-ui="context-menu"
        data-control-family="popup"
        className="cui-popup"
        data-popup-kind="context-menu"
        data-slot="item-indicator"
      >
        <MenuCheckGlyph />
      </ContextMenuPrimitive.CheckboxItemIndicator>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}

export function ContextMenuRadioGroup<TValue extends string = string>({ className, ...props }: ContextMenuRadioGroupProps<TValue>) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-control-ui="context-menu"
      data-control-family="popup"
      data-popup-kind="context-menu"
      data-slot="radio-group"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function ContextMenuRadioItem({ className, children, value, ...props }: ContextMenuRadioItemProps) {
  return (
    <ContextMenuPrimitive.RadioItem
      value={value}
      data-control-ui="context-menu"
      data-popup-kind="context-menu"
      data-slot="radio-item"
      data-control-family="popup"
      data-popup-part="item"
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <ContextMenuPrimitive.RadioItemIndicator
        data-control-ui="context-menu"
        data-control-family="popup"
        className="cui-popup"
        data-popup-kind="context-menu"
        data-slot="item-indicator"
      >
        <span
          data-control-ui="context-menu"
          data-control-family="popup"
          data-popup-kind="context-menu"
          data-slot="radio-indicator"
          className="cui-popup block size-1.5"
        />
      </ContextMenuPrimitive.RadioItemIndicator>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
}

export function ContextMenuLabel({ className, inset = false, ...props }: ContextMenuLabelProps) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-control-ui="context-menu"
      data-popup-kind="context-menu"
      data-slot="label"
      data-control-family="popup"
      data-popup-part="label"
      data-inset={inset || undefined}
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return (
    <ContextMenuPrimitive.Separator
      data-control-ui="context-menu"
      data-popup-kind="context-menu"
      data-slot="separator"
      data-control-family="popup"
      data-popup-part="separator"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps) {
  return (
    <span
      data-control-ui="context-menu"
      data-popup-kind="context-menu"
      data-slot="shortcut"
      data-control-family="popup"
      data-popup-part="shortcut"
      aria-hidden="true"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function ContextMenuSub(props: ContextMenuSubProps) {
  return <ContextMenuPrimitive.SubmenuRoot {...props} />;
}

export function ContextMenuSubTrigger({ className, inset = false, children, ...props }: ContextMenuSubTriggerProps) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-control-ui="context-menu"
      data-popup-kind="context-menu"
      data-slot="sub-trigger"
      data-control-family="popup"
      data-popup-part="item"
      data-inset={inset || undefined}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...props}
    >
      {children}
      <span
        data-control-ui="context-menu"
        data-popup-kind="context-menu"
        data-control-family="popup"
        className="cui-popup"
        data-slot="sub-trigger-indicator"
        data-icon-dir="inline"
        aria-hidden="true"
      >
        <MenuSubmenuGlyph />
      </span>
    </ContextMenuPrimitive.SubmenuTrigger>
  );
}

export function ContextMenuSubContent({
  className,
  side,
  sideOffset = -4,
  align,
  alignOffset = -5,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  ...props
}: ContextMenuSubContentProps) {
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
      <ContextMenuPrimitive.Popup
        data-control-ui="context-menu"
        data-popup-kind="context-menu"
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
