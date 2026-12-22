"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { ControlledChoice } from "@/components/control-ui/control-props";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { ButtonKnobStyle } from "@/components/control-ui/knob-contracts/button-knobs";
import type { FieldKnobStyle } from "@/components/control-ui/knob-contracts/field-knobs";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { nameListboxAfterOwner } from "@/components/control-ui/lib/listbox-name";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { popupItemFocusProps } from "@/components/control-ui/lib/popup-item-focus";
import { type SkinIconProps, skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin, useSkinIcon } from "@/components/control-ui/skin-provider";
import { popupItemStructureClasses } from "@/components/control-ui/surface-variants";
import { Button } from "@/components/control-ui/ui/button";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";

export type SelectProps<TValue extends string = string> = Omit<ControlledChoice<TValue>, "value"> &
  Pick<
    SelectPrimitive.Root.Props<TValue>,
    | "open"
    | "defaultOpen"
    | "onOpenChange"
    | "onOpenChangeComplete"
    | "actionsRef"
    | "modal"
    | "highlightItemOnHover"
    | "disabled"
    | "readOnly"
    | "required"
    | "id"
    | "name"
    | "form"
    | "autoComplete"
    | "inputRef"
  > & {
    value?: TValue | null;
    items?: Record<string, ReactNode> | readonly { value: TValue; label: ReactNode }[];
    children?: ReactNode;
  };

export const selectTriggerVariants = ["surface", "ghost"] as const;

export type SelectTriggerVariant = (typeof selectTriggerVariants)[number];

export type SelectTriggerProps = Omit<ComponentProps<"button">, "style"> &
  Pick<SelectPrimitive.Trigger.Props, "nativeButton" | "render"> & {
    style?: CSSProperties & FieldKnobStyle & ButtonKnobStyle & PopupKnobStyle;
    size?: ControlSize;
    variant?: SelectTriggerVariant;
  };

export type SelectValueProps = Omit<ComponentProps<"span">, "children"> & {
  placeholder?: ReactNode;
  children?: ReactNode | ((value: string) => ReactNode);
};

export type SelectContentProps = Omit<ComponentProps<"div">, "style"> &
  Pick<
    ComponentProps<typeof SelectPrimitive.Positioner>,
    | "alignItemWithTrigger"
    | "side"
    | "sideOffset"
    | "align"
    | "alignOffset"
    | "anchor"
    | "collisionBoundary"
    | "collisionPadding"
    | "collisionAvoidance"
  > & { style?: CSSProperties & PopupKnobStyle };

export type SelectItemProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle } & {
  value: string;
  label?: string;
  disabled?: boolean;
};

export type SelectGroupProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type SelectGroupLabelProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type SelectSeparatorProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function Select<TValue extends string = string>({ children, onValueChange, ...props }: SelectProps<TValue>) {
  return (
    <SelectPrimitive.Root<TValue>
      {...props}
      onValueChange={(value) => {
        if (value !== null) onValueChange?.(value);
      }}
    >
      {children}
    </SelectPrimitive.Root>
  );
}

const selectTriggerLayoutClasses = "group relative isolate inline-flex shrink-0 items-center justify-between overflow-visible";

function SelectChevronIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SelectCheckIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M2.5 6.5 5 9l4.5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SelectIcon() {
  const ChevronDownGlyph = useSkinIcon("chevronDown", SelectChevronIcon);
  return (
    <SelectPrimitive.Icon
      data-control-ui="select"
      data-control-family="popup"
      data-popup-kind="select"
      data-slot="icon"
      className="cui-popup relative z-1"
    >
      <ChevronDownGlyph aria-hidden="true" />
    </SelectPrimitive.Icon>
  );
}

export function SelectTrigger({ size = "md", variant = "surface", className, children, disabled, ...props }: SelectTriggerProps) {
  if (variant === "ghost") {
    return (
      <SelectPrimitive.Trigger
        render={<Button variant="ghost" size={size} />}
        className={cn(selectTriggerLayoutClasses, className)}
        disabled={disabled}
        {...props}
      >
        {children}
        <SelectIcon />
      </SelectPrimitive.Trigger>
    );
  }
  return (
    <SelectPrimitive.Trigger
      data-control-ui="select"
      data-control-family="field"
      data-field-kind="select"
      data-slot="trigger"
      data-control="true"
      data-size={size}
      className={cn("cui-field", selectTriggerLayoutClasses, className)}
      disabled={disabled}
      {...props}
    >
      <span
        data-control-ui="select"
        data-control-family="field"
        data-field-kind="select"
        data-slot="value"
        className="cui-field inline-flex min-w-0 items-center gap-[inherit]"
      >
        {children}
      </span>
      <SelectIcon />
    </SelectPrimitive.Trigger>
  );
}

export function SelectValue({ className, children, ...props }: SelectValueProps) {
  return (
    <SelectPrimitive.Value
      data-control-ui="select"
      data-control-family="popup"
      data-popup-kind="select"
      data-slot="value-text"
      className={cn("cui-popup min-w-0 truncate", className)}
      {...props}
    >
      {children}
    </SelectPrimitive.Value>
  );
}

export function SelectContent({
  className,
  children,
  alignItemWithTrigger,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  ref,
  ...props
}: SelectContentProps) {
  const skin = useSkin();
  const popupRef = useMergedRefs(nameListboxAfterOwner, ref);
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        {...skinScopeAttributes(skin)}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        alignItemWithTrigger={alignItemWithTrigger ?? skin.selectAlignItemWithTrigger ?? false}
        className="z-(--z-popup)"
      >
        <SelectPrimitive.Popup
          data-control-ui="select"
          data-popup-kind="select"
          data-slot="content"
          data-surface="floating"
          data-control-family="popup"
          data-popup-part="list-surface"
          className={cn(
            "cui-popup grid min-w-[min(var(--anchor-width),var(--available-width,100vw))] grid-rows-[minmax(0,1fr)]",
            className,
          )}
          {...props}
          ref={popupRef}
        >
          <ScrollArea lockAxis="x" viewportProps={{ render: renderListAsScrollViewport }}>
            {children}
          </ScrollArea>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

// Base UI measures and scrolls Select.List itself; the viewport's role/tabIndex would mask the listbox.
function renderListAsScrollViewport({ role: _role, tabIndex: _tabIndex, ...viewportProps }: ComponentProps<"div">) {
  return <SelectPrimitive.List {...viewportProps} />;
}

export function SelectItem({ className, children, disabled, ...props }: SelectItemProps) {
  const CheckGlyph = useSkinIcon("check", SelectCheckIcon);
  return (
    <SelectPrimitive.Item
      data-control-ui="select"
      data-popup-kind="select"
      data-slot="item"
      data-control-family="popup"
      data-popup-part="item"
      disabled={disabled}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <SelectPrimitive.ItemText
        data-control-ui="select"
        data-control-family="popup"
        data-popup-kind="select"
        data-slot="item-text"
        className="cui-popup flex min-w-0 flex-1 items-center"
      >
        {children}
      </SelectPrimitive.ItemText>
      <span
        data-control-ui="select"
        data-control-family="popup"
        data-popup-kind="select"
        data-slot="item-indicator"
        className="cui-popup flex shrink-0 items-center justify-center"
      >
        <SelectPrimitive.ItemIndicator>
          <CheckGlyph aria-hidden="true" />
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  );
}

export function SelectGroup({ className, ...props }: SelectGroupProps) {
  return (
    <SelectPrimitive.Group
      data-control-ui="select"
      data-control-family="popup"
      data-popup-kind="select"
      data-slot="group"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return (
    <SelectPrimitive.GroupLabel
      data-control-ui="select"
      data-control-family="popup"
      data-popup-kind="select"
      data-slot="group-label"
      data-popup-part="label"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

export function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      data-control-ui="select"
      data-control-family="popup"
      data-popup-kind="select"
      data-slot="separator"
      data-popup-part="separator"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}
