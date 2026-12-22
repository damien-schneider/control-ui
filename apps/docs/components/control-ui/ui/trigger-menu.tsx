"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import type { ComponentProps, CSSProperties } from "react";
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { OpenChangeEventDetails } from "@/components/control-ui/control-props";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { nameListboxAfterOwner } from "@/components/control-ui/lib/listbox-name";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin } from "@/components/control-ui/skin-provider";
import { popupItemStructureClasses } from "@/components/control-ui/surface-variants";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";

export type TriggerMenuProps = Omit<ComponentProps<"div">, "style"> &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "align" | "alignOffset" | "sideOffset" | "collisionBoundary" | "collisionPadding" | "collisionAvoidance"
  > & {
    open: boolean;
    onOpenChange?: (open: boolean, eventDetails: OpenChangeEventDetails) => void;
    anchorRect: DOMRect | null;
    side?: "top" | "bottom";
    style?: CSSProperties & PopupKnobStyle;
  };

export type TriggerMenuListProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export type TriggerMenuItemProps = Omit<
  Omit<ComponentProps<"div">, "onSelect"> & {
    active?: boolean;
    disabled?: boolean;
  },
  "style"
> & { style?: CSSProperties & PopupKnobStyle };

export type TriggerMenuEmptyProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type TriggerMenuGroupProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export type TriggerMenuGroupLabelProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export type TriggerMenuIconProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & PopupKnobStyle };

export function TriggerMenu({
  open,
  onOpenChange,
  anchorRect,
  side = "top",
  align = "start",
  sideOffset = 8,
  alignOffset,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  className,
  children,
  onMouseDown,
  ...props
}: TriggerMenuProps) {
  const skin = useSkin();
  return (
    <PopoverPrimitive.Root open={open} onOpenChange={(next, eventDetails) => onOpenChange?.(next, eventDetails)} modal={false}>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          data-control-ui="trigger-menu"
          data-popup-kind="trigger-menu"
          data-control-family="popup"
          data-slot="positioner"
          {...skinScopeAttributes(skin)}
          anchor={anchorRect === null ? undefined : { getBoundingClientRect: () => anchorRect }}
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionBoundary={collisionBoundary}
          collisionPadding={collisionPadding}
          collisionAvoidance={collisionAvoidance}
          className="cui-popup z-(--z-popup)"
        >
          <PopoverPrimitive.Popup
            data-control-ui="trigger-menu"
            data-popup-kind="trigger-menu"
            data-control-family="popup"
            data-slot="root"
            data-surface="floating"
            data-popup-part="list-surface"
            role="presentation"
            className={cn("cui-popup grid w-64 grid-rows-[minmax(0,1fr)]", className)}
            {...props}
            initialFocus={false}
            finalFocus={false}
            onMouseDown={(event) => {
              onMouseDown?.(event);
              event.preventDefault();
            }}
          >
            <ScrollArea lockAxis="x">{children}</ScrollArea>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export function TriggerMenuList({ className, ref, ...props }: TriggerMenuListProps) {
  const listRef = useMergedRefs(nameListboxAfterOwner, ref);
  return (
    <div
      data-control-ui="trigger-menu"
      data-popup-kind="trigger-menu"
      data-slot="list"
      data-control-family="popup"
      data-popup-part="list-content"
      role="listbox"
      className={cn("cui-popup flex flex-col", className)}
      {...props}
      ref={listRef}
    />
  );
}

// Scrolls only the menu's own scroller; scrollIntoView would also scroll the page whenever the popup sits outside the viewport.
function revealInMenu(item: HTMLElement) {
  const surface = item.closest('[data-popup-part="list-surface"]');
  if (surface === null) return;
  for (let scroller = item.parentElement; scroller !== null; scroller = scroller.parentElement) {
    const { overflowY } = getComputedStyle(scroller);
    if (overflowY === "auto" || overflowY === "scroll") {
      const itemRect = item.getBoundingClientRect();
      const scrollerRect = scroller.getBoundingClientRect();
      if (itemRect.top < scrollerRect.top) scroller.scrollTop -= scrollerRect.top - itemRect.top;
      else if (itemRect.bottom > scrollerRect.bottom) scroller.scrollTop += itemRect.bottom - scrollerRect.bottom;
      return;
    }
    if (scroller === surface) return;
  }
}

export function TriggerMenuItem({
  className,
  active = false,
  disabled = false,
  onMouseDown,
  onClick,
  ref,
  ...props
}: TriggerMenuItemProps) {
  const itemRef = useRef<HTMLDivElement | null>(null);
  const mergedRef = useMergedRefs(itemRef, ref);
  useEffect(() => {
    const item = itemRef.current;
    // A hovered item was activated by the pointer and is already under it; only keyboard moves need revealing.
    if (active && item !== null && !item.matches(":hover")) revealInMenu(item);
  }, [active]);

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: options never take focus; the text input that owns the menu handles the keyboard.
    <div
      data-control-ui="trigger-menu"
      data-popup-kind="trigger-menu"
      data-control-family="popup"
      data-slot="item"
      data-popup-part="item"
      role="option"
      tabIndex={-1}
      aria-selected={active}
      aria-disabled={disabled || undefined}
      data-highlighted={active ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      onMouseDown={(event) => {
        event.preventDefault();
        if (disabled) return;
        onMouseDown?.(event);
      }}
      onClick={disabled ? undefined : onClick}
      className={cn("cui-popup", popupItemStructureClasses, className)}
      {...props}
      ref={mergedRef}
    />
  );
}

export function TriggerMenuIcon({ className, ...props }: TriggerMenuIconProps) {
  return (
    <span
      data-control-ui="trigger-menu"
      data-control-family="popup"
      data-popup-kind="trigger-menu"
      data-slot="icon"
      className={cn("cui-popup flex shrink-0 items-center justify-center", className)}
      {...props}
    />
  );
}

export function TriggerMenuEmpty({ className, ...props }: TriggerMenuEmptyProps) {
  return (
    <div
      data-control-ui="trigger-menu"
      data-control-family="popup"
      data-popup-kind="trigger-menu"
      data-slot="empty"
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}

const TriggerMenuGroupContext = createContext<((labelId: string | undefined) => void) | null>(null);

export function TriggerMenuGroup({ className, ...props }: TriggerMenuGroupProps) {
  const [labelId, setLabelId] = useState<string>();
  return (
    <TriggerMenuGroupContext value={setLabelId}>
      {/* biome-ignore lint/a11y/useSemanticElements: WAI-ARIA listbox option groups are role="group"; a fieldset is a form grouping. */}
      <div
        data-control-ui="trigger-menu"
        data-control-family="popup"
        data-popup-kind="trigger-menu"
        data-slot="group"
        role="group"
        aria-labelledby={labelId}
        className={cn("cui-popup flex flex-col", className)}
        {...props}
      />
    </TriggerMenuGroupContext>
  );
}

export function TriggerMenuGroupLabel({ className, id: idProp, ...props }: TriggerMenuGroupLabelProps) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const setLabelId = useContext(TriggerMenuGroupContext);
  useLayoutEffect(() => {
    setLabelId?.(id);
    return () => setLabelId?.(undefined);
  }, [id, setLabelId]);
  return (
    <div
      data-control-ui="trigger-menu"
      data-popup-kind="trigger-menu"
      data-slot="group-label"
      data-control-family="popup"
      data-popup-part="label"
      id={id}
      className={cn("cui-popup", className)}
      {...props}
    />
  );
}
