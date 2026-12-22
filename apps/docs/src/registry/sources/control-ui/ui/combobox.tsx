"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { createContext, use, useEffect, useState } from "react";
import { knobOverrides } from "@/components/control-ui/control-props";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { FieldKnobStyle } from "@/components/control-ui/knob-contracts/field-knobs";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn, stateClassName } from "@/components/control-ui/lib/cn";
import { nameListboxAfterOwner } from "@/components/control-ui/lib/listbox-name";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { popupItemFocusProps } from "@/components/control-ui/lib/popup-item-focus";
import { type SkinIconProps, skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin, useSkinIcon } from "@/components/control-ui/skin-provider";
import { popupItemStructureClasses } from "@/components/control-ui/surface-variants";
import {
  InputGroup,
  InputGroupAddon,
  type InputGroupProps,
  useInputGroupControlRef,
  useIsInsideInputGroup,
} from "@/components/control-ui/ui/input-group";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";
import { shouldAcceptComboboxValueChange } from "./combobox-disabled-selection";

export type ComboboxProps<Value = string, Multiple extends boolean | undefined = false> = Pick<
  ComboboxPrimitive.Root.Props<Value, Multiple>,
  | "children"
  | "multiple"
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "inputValue"
  | "defaultInputValue"
  | "onInputValueChange"
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "onOpenChangeComplete"
  | "actionsRef"
  | "id"
  | "inputRef"
  | "disabled"
  | "readOnly"
  | "required"
  | "name"
  | "form"
  | "autoHighlight"
  | "highlightItemOnHover"
  | "loopFocus"
  | "grid"
  | "locale"
  | "itemToStringLabel"
  | "itemToStringValue"
  | "isItemEqualToValue"
  | "onItemHighlighted"
  | "openOnInputClick"
  | "filter"
  | "filteredItems"
  | "limit"
  | "virtualized"
  | "modal"
> & { items?: readonly Value[] };

export type ComboboxInputProps = Omit<Omit<ComponentProps<"input">, "size">, "style"> & { style?: CSSProperties & FieldKnobStyle } & {
  size?: ControlSize;
  /** Accessible name of the built-in trigger button. */
  triggerLabel?: string;
};

export type ComboboxInputGroupProps = Omit<InputGroupProps, "render">;

export type ComboboxTriggerProps = ComponentProps<"button"> & { style?: CSSProperties & FieldKnobStyle };

export type ComboboxContentProps = Omit<
  ComboboxPrimitive.Popup.Props &
    Pick<
      ComboboxPrimitive.Positioner.Props,
      "side" | "sideOffset" | "align" | "alignOffset" | "anchor" | "collisionBoundary" | "collisionPadding" | "collisionAvoidance"
    >,
  "style"
> & { style?: CSSProperties & PopupKnobStyle };

export type ComboboxListProps<Value = unknown> = Omit<ComponentProps<"div">, "children"> & {
  children?: ReactNode | ((item: Value, index: number) => ReactNode);
} & { style?: CSSProperties & PopupKnobStyle };

export type ComboboxItemProps<Value = unknown> = Omit<
  Omit<ComponentProps<"div">, "value"> & {
    value?: Value;
    disabled?: boolean;
  },
  "style"
> & { style?: CSSProperties & PopupKnobStyle };

export type ComboboxEmptyProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & FieldKnobStyle & PopupKnobStyle };

export type ComboboxGroupProps = ComponentProps<"div"> & { style?: CSSProperties & FieldKnobStyle };

export type ComboboxGroupLabelProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

type DisabledComboboxValueRegistry = {
  register: (value: unknown, disabled: boolean) => () => void;
};

const ComboboxDisabledValueContext = createContext<DisabledComboboxValueRegistry | null>(null);

export function Combobox<Value = string, Multiple extends boolean | undefined = false>({
  children,
  onValueChange,
  autoHighlight = true,
  ...props
}: ComboboxProps<Value, Multiple>) {
  const [disabledValues] = useState(() => new Set<unknown>());
  const [committedValue, setCommittedValue] = useState<unknown>(() => props.value ?? props.defaultValue ?? null);
  const [disabledValueRegistry] = useState<DisabledComboboxValueRegistry>(() => ({
    register(value, disabled) {
      if (!disabled || value === undefined) return () => {};
      disabledValues.add(value);
      return () => disabledValues.delete(value);
    },
  }));

  return (
    <ComboboxDisabledValueContext.Provider value={disabledValueRegistry}>
      <ComboboxPrimitive.Root
        autoHighlight={autoHighlight}
        {...props}
        onValueChange={(value, eventDetails) => {
          const previousValue = props.value === undefined ? committedValue : props.value;
          if (!shouldAcceptComboboxValueChange(value, previousValue, disabledValues)) {
            eventDetails.cancel();
            return;
          }
          onValueChange?.(value, eventDetails);
          if (!eventDetails.isCanceled) setCommittedValue(value);
        }}
      >
        {children}
      </ComboboxPrimitive.Root>
    </ComboboxDisabledValueContext.Provider>
  );
}

function ComboboxChevronIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ComboboxTrigger({ className, children, "aria-label": ariaLabel = "Toggle suggestions", ...props }: ComboboxTriggerProps) {
  const ChevronDownGlyph = useSkinIcon("chevronDown", ComboboxChevronIcon);
  return (
    <ComboboxPrimitive.Trigger
      data-control-ui="combobox"
      data-control-family="field"
      data-field-kind="combobox"
      data-slot="trigger"
      aria-label={ariaLabel}
      className={cn("cui-field group inline-flex size-6 shrink-0 items-center justify-center", className)}
      {...props}
    >
      {children ?? (
        <ComboboxPrimitive.Icon
          data-control-ui="combobox"
          data-control-family="field"
          className="cui-field"
          data-field-kind="combobox"
          data-slot="icon"
        >
          <ChevronDownGlyph aria-hidden="true" />
        </ComboboxPrimitive.Icon>
      )}
    </ComboboxPrimitive.Trigger>
  );
}

export function ComboboxInputGroup(props: ComboboxInputGroupProps) {
  return <InputGroup {...props} render={<ComboboxPrimitive.InputGroup />} />;
}

export function ComboboxInput({ ref, size = "md", className, triggerLabel, ...props }: ComboboxInputProps) {
  const triggerStyle = knobOverrides(props.style);
  const groupControlRef = useInputGroupControlRef(ref);
  if (useIsInsideInputGroup()) {
    return (
      <>
        <ComboboxPrimitive.Input
          {...props}
          ref={groupControlRef}
          data-control-ui="input-group"
          data-control-family="field"
          data-field-kind="input-group"
          data-slot="input"
          className={cn("cui-field h-full min-w-0 flex-1", className)}
        />
        <InputGroupAddon>
          <ComboboxTrigger aria-label={triggerLabel} style={triggerStyle} />
        </InputGroupAddon>
      </>
    );
  }
  return (
    <ComboboxPrimitive.InputGroup
      data-control-ui="combobox"
      data-control-family="field"
      data-field-kind="combobox"
      data-slot="input-group"
      className="cui-field relative flex w-full items-center"
    >
      <ComboboxPrimitive.Input
        ref={ref}
        data-control-ui="combobox"
        data-field-kind="combobox"
        data-slot="input"
        data-control="true"
        data-control-family="field"
        data-size={size}
        className={cn("cui-field w-full min-w-0", className)}
        {...props}
      />
      <ComboboxTrigger aria-label={triggerLabel} className="absolute end-1.5 top-1/2 -translate-y-1/2" style={triggerStyle} />
    </ComboboxPrimitive.InputGroup>
  );
}

const comboboxContentClasses = "w-[var(--anchor-width)]";

export function ComboboxContent({
  className,
  children,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  ...props
}: ComboboxContentProps) {
  const skin = useSkin();
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        data-control-ui="combobox"
        data-popup-kind="combobox"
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
        <ComboboxPrimitive.Popup
          data-control-ui="combobox"
          data-popup-kind="combobox"
          data-control-family="popup"
          data-slot="content"
          data-surface="floating"
          data-popup-part="list-surface"
          className={stateClassName(cn("cui-popup", comboboxContentClasses), className)}
          {...props}
        >
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

export function ComboboxList<Value = unknown>({ className, children, ref, ...props }: ComboboxListProps<Value>) {
  const listRef = useMergedRefs(nameListboxAfterOwner, ref);
  return (
    <ScrollArea
      className="w-full"
      viewportClassName="overscroll-y-contain"
      maxHeight="min(var(--cui-popup-list-max-height), var(--available-height))"
      lockAxis="x"
    >
      <ComboboxPrimitive.List
        data-control-ui="combobox"
        data-popup-kind="combobox"
        data-slot="list"
        data-control-family="popup"
        data-popup-part="list-content"
        className={cn("cui-popup", className)}
        {...props}
        ref={listRef}
      >
        {children}
      </ComboboxPrimitive.List>
    </ScrollArea>
  );
}

export function ComboboxEmpty({ className, children, ...props }: ComboboxEmptyProps) {
  return (
    <ComboboxPrimitive.Empty
      data-control-ui="combobox"
      data-control-family="popup"
      data-popup-kind="combobox"
      data-slot="empty"
      className={cn("cui-popup empty:h-0 empty:overflow-hidden empty:p-0", className)}
      {...props}
    >
      {children}
    </ComboboxPrimitive.Empty>
  );
}

function ComboboxCheckIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M2.5 6.5 5 9l4.5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ComboboxItem<Value = unknown>({ className, children, disabled, value, ...props }: ComboboxItemProps<Value>) {
  const disabledValueRegistry = use(ComboboxDisabledValueContext);
  const CheckGlyph = useSkinIcon("check", ComboboxCheckIcon);

  useEffect(() => disabledValueRegistry?.register(value, Boolean(disabled)), [disabled, disabledValueRegistry, value]);

  return (
    <ComboboxPrimitive.Item
      data-control-ui="combobox"
      data-popup-kind="combobox"
      data-control-family="popup"
      data-slot="item"
      data-popup-part="item"
      data-disabled={disabled ? "true" : undefined}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      value={value}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <span
        data-control-ui="combobox"
        data-control-family="popup"
        data-popup-kind="combobox"
        data-slot="item-text"
        className="cui-popup flex min-w-0 flex-1 items-center"
      >
        {children}
      </span>
      <span
        data-control-ui="combobox"
        data-popup-kind="combobox"
        data-control-family="popup"
        data-slot="item-indicator"
        className="cui-popup flex shrink-0 items-center justify-center"
      >
        <ComboboxPrimitive.ItemIndicator>
          <CheckGlyph aria-hidden="true" />
        </ComboboxPrimitive.ItemIndicator>
      </span>
    </ComboboxPrimitive.Item>
  );
}

export function ComboboxGroup({ className, children, ...props }: ComboboxGroupProps) {
  return (
    <ComboboxPrimitive.Group
      data-control-ui="combobox"
      data-control-family="field"
      data-field-kind="combobox"
      data-slot="group"
      className={cn("cui-field", className)}
      {...props}
    >
      {children}
    </ComboboxPrimitive.Group>
  );
}

export function ComboboxGroupLabel({ className, children, ...props }: ComboboxGroupLabelProps) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-control-ui="combobox"
      data-popup-kind="combobox"
      data-slot="group-label"
      data-control-family="popup"
      data-popup-part="label"
      className={cn("cui-popup", className)}
      {...props}
    >
      {children}
    </ComboboxPrimitive.GroupLabel>
  );
}
