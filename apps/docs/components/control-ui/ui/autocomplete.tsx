"use client";

import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { knobOverrides } from "@/components/control-ui/control-props";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { FieldKnobStyle } from "@/components/control-ui/knob-contracts/field-knobs";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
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

export type AutocompleteProps<Value = string> = Pick<
  AutocompletePrimitive.Root.Props<Value>,
  | "children"
  | "onValueChange"
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "onOpenChangeComplete"
  | "actionsRef"
  | "modal"
  | "disabled"
  | "readOnly"
  | "required"
  | "id"
  | "name"
  | "form"
  | "inputRef"
  | "submitOnItemClick"
  | "mode"
  | "autoHighlight"
  | "keepHighlight"
  | "highlightItemOnHover"
  | "onItemHighlighted"
  | "loopFocus"
  | "grid"
  | "virtualized"
  | "limit"
  | "openOnInputClick"
  | "filter"
  | "filteredItems"
  | "locale"
  | "itemToStringValue"
> & {
  items?: readonly Value[];
  value?: string;
  defaultValue?: string;
};

export type AutocompleteInputProps = Omit<Omit<ComponentProps<"input">, "size">, "style"> & { style?: CSSProperties & FieldKnobStyle } & {
  size?: ControlSize;
  /** Accessible name of the built-in clear button. */
  clearLabel?: string;
};

export type AutocompleteInputGroupProps = Omit<InputGroupProps, "render">;

export type AutocompleteClearProps = ComponentProps<"button"> & { style?: CSSProperties & FieldKnobStyle };

export type AutocompleteContentProps = Omit<ComponentProps<"div">, "style"> &
  Pick<
    ComponentProps<typeof AutocompletePrimitive.Positioner>,
    "side" | "sideOffset" | "align" | "alignOffset" | "anchor" | "collisionBoundary" | "collisionPadding" | "collisionAvoidance"
  > & { style?: CSSProperties & PopupKnobStyle };

export type AutocompleteListProps<Value = unknown> = Omit<ComponentProps<"div">, "children"> & {
  children?: ReactNode | ((item: Value, index: number) => ReactNode);
} & { style?: CSSProperties & PopupKnobStyle };

export type AutocompleteItemProps<Value = unknown> = Omit<
  Omit<ComponentProps<"div">, "value"> & {
    value?: Value;
    disabled?: boolean;
  },
  "style"
> & { style?: CSSProperties & PopupKnobStyle };

export type AutocompleteEmptyProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & FieldKnobStyle & PopupKnobStyle };

export type AutocompleteGroupProps = ComponentProps<"div"> & { style?: CSSProperties & FieldKnobStyle };

export type AutocompleteGroupLabelProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function Autocomplete<Value = string>({ children, autoHighlight = true, ...props }: AutocompleteProps<Value>) {
  return (
    <AutocompletePrimitive.Root autoHighlight={autoHighlight} {...props}>
      {children}
    </AutocompletePrimitive.Root>
  );
}

function AutocompleteClearIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M3 3 9 9M9 3 3 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AutocompleteClear({ className, children, "aria-label": ariaLabel = "Clear search", ...props }: AutocompleteClearProps) {
  const CloseGlyph = useSkinIcon("close", AutocompleteClearIcon);
  return (
    <AutocompletePrimitive.Clear
      data-control-ui="autocomplete"
      data-control-family="field"
      data-field-kind="autocomplete"
      data-slot="clear"
      aria-label={ariaLabel}
      className={cn("cui-field inline-flex size-6 shrink-0 items-center justify-center", className)}
      {...props}
    >
      {children ?? <CloseGlyph aria-hidden="true" />}
    </AutocompletePrimitive.Clear>
  );
}

export function AutocompleteInputGroup(props: AutocompleteInputGroupProps) {
  return <InputGroup {...props} render={<AutocompletePrimitive.InputGroup />} />;
}

export function AutocompleteInput({ ref, size = "md", className, clearLabel, ...props }: AutocompleteInputProps) {
  const clearStyle = knobOverrides(props.style);
  const groupControlRef = useInputGroupControlRef(ref);
  if (useIsInsideInputGroup()) {
    return (
      <>
        <AutocompletePrimitive.Input
          {...props}
          ref={groupControlRef}
          data-control-ui="input-group"
          data-control-family="field"
          data-field-kind="input-group"
          data-slot="input"
          className={cn("cui-field h-full min-w-0 flex-1", className)}
        />
        <InputGroupAddon>
          <AutocompleteClear aria-label={clearLabel} style={clearStyle} />
        </InputGroupAddon>
      </>
    );
  }
  return (
    <AutocompletePrimitive.InputGroup
      data-control-ui="autocomplete"
      data-control-family="field"
      data-field-kind="autocomplete"
      data-slot="root"
      className="cui-field relative flex w-full items-center"
    >
      <AutocompletePrimitive.Input
        ref={ref}
        data-control-ui="autocomplete"
        data-field-kind="autocomplete"
        data-slot="input"
        data-control="true"
        data-control-family="field"
        data-size={size}
        className={cn("cui-field w-full min-w-0", className)}
        {...props}
      />
      <AutocompleteClear aria-label={clearLabel} className="absolute end-1.5 top-1/2 -translate-y-1/2" style={clearStyle} />
    </AutocompletePrimitive.InputGroup>
  );
}

export function AutocompleteContent({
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
}: AutocompleteContentProps) {
  const skin = useSkin();
  return (
    <AutocompletePrimitive.Portal>
      <AutocompletePrimitive.Positioner
        data-control-ui="autocomplete"
        data-popup-kind="autocomplete"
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
        <AutocompletePrimitive.Popup
          data-control-ui="autocomplete"
          data-popup-kind="autocomplete"
          data-control-family="popup"
          data-slot="content"
          data-surface="floating"
          data-popup-part="list-surface"
          className={cn("cui-popup w-[var(--anchor-width)]", className)}
          {...props}
        >
          {children}
        </AutocompletePrimitive.Popup>
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  );
}

export function AutocompleteList<Value = unknown>({ className, children, ref, ...props }: AutocompleteListProps<Value>) {
  const listRef = useMergedRefs(nameListboxAfterOwner, ref);
  return (
    <ScrollArea
      className="w-full"
      viewportClassName="overscroll-y-contain"
      maxHeight="min(var(--cui-popup-list-max-height), var(--available-height))"
      lockAxis="x"
    >
      <AutocompletePrimitive.List
        data-control-ui="autocomplete"
        data-popup-kind="autocomplete"
        data-slot="list"
        data-control-family="popup"
        data-popup-part="list-content"
        className={cn("cui-popup", className)}
        {...props}
        ref={listRef}
      >
        {children}
      </AutocompletePrimitive.List>
    </ScrollArea>
  );
}

export function AutocompleteEmpty({ className, children, ...props }: AutocompleteEmptyProps) {
  return (
    <AutocompletePrimitive.Empty
      data-control-ui="autocomplete"
      data-control-family="popup"
      data-popup-kind="autocomplete"
      data-slot="empty"
      className={cn("cui-popup empty:h-0 empty:overflow-hidden empty:p-0", className)}
      {...props}
    >
      {children}
    </AutocompletePrimitive.Empty>
  );
}

export function AutocompleteItem<Value = unknown>({ className, children, disabled, ...props }: AutocompleteItemProps<Value>) {
  return (
    <AutocompletePrimitive.Item
      data-control-ui="autocomplete"
      data-popup-kind="autocomplete"
      data-control-family="popup"
      data-slot="item"
      data-popup-part="item"
      disabled={disabled}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...mergeProps(popupItemFocusProps, props)}
    >
      <span
        data-control-ui="autocomplete"
        data-control-family="popup"
        data-popup-kind="autocomplete"
        data-slot="item-text"
        className="cui-popup flex min-w-0 flex-1 items-center"
      >
        {children}
      </span>
    </AutocompletePrimitive.Item>
  );
}

export function AutocompleteGroup({ className, children, ...props }: AutocompleteGroupProps) {
  return (
    <AutocompletePrimitive.Group
      data-control-ui="autocomplete"
      data-control-family="field"
      data-field-kind="autocomplete"
      data-slot="group"
      className={cn("cui-field", className)}
      {...props}
    >
      {children}
    </AutocompletePrimitive.Group>
  );
}

export function AutocompleteGroupLabel({ className, children, ...props }: AutocompleteGroupLabelProps) {
  return (
    <AutocompletePrimitive.GroupLabel
      data-control-ui="autocomplete"
      data-popup-kind="autocomplete"
      data-slot="group-label"
      data-control-family="popup"
      data-popup-part="label"
      className={cn("cui-popup", className)}
      {...props}
    >
      {children}
    </AutocompletePrimitive.GroupLabel>
  );
}
