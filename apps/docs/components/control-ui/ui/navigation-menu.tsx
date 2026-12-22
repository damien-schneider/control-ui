"use client";

import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import type { ComponentProps, CSSProperties } from "react";
import { createContext, use } from "react";
import type { ButtonKnobStyle } from "@/components/control-ui/knob-contracts/button-knobs";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { type SkinIconProps, skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin, useSkinIcon } from "@/components/control-ui/skin-provider";

export type NavigationMenuProps = ComponentProps<"nav"> & {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  orientation?: "horizontal" | "vertical";
  delay?: number;
  closeDelay?: number;
} & { style?: CSSProperties & PopupKnobStyle };

export type NavigationMenuListProps = ComponentProps<"ul"> & { style?: CSSProperties & PopupKnobStyle };

export type NavigationMenuItemProps = ComponentProps<"li"> & {
  value?: string;
} & { style?: CSSProperties & PopupKnobStyle };

export type NavigationMenuTriggerProps = Omit<ComponentProps<"button">, "style"> & {
  style?: CSSProperties & ButtonKnobStyle & PopupKnobStyle;
};

export type NavigationMenuContentProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export type NavigationMenuLinkProps = Omit<ComponentProps<"a">, "style"> &
  Pick<NavigationMenuPrimitive.Link.Props, "render"> & {
    style?: CSSProperties & ButtonKnobStyle & PopupKnobStyle;
    active?: boolean;
    closeOnClick?: boolean;
  };

export type NavigationMenuViewportProps = Omit<ComponentProps<"div">, "style"> &
  Pick<
    NavigationMenuPrimitive.Positioner.Props,
    "side" | "align" | "alignOffset" | "collisionBoundary" | "collisionPadding" | "collisionAvoidance"
  > & {
    /** Distance from the trigger in pixels. The pointer can cross it without closing the panel. */
    sideOffset?: number;
    style?: CSSProperties & PopupKnobStyle;
  };

type NavigationMenuPositionerStyle = CSSProperties & { "--_navigation-menu-side-offset": string };

const NavigationMenuPanelContext = createContext(false);

export function NavigationMenu({ className, children, ...props }: NavigationMenuProps) {
  return (
    <NavigationMenuPrimitive.Root
      data-control-ui="navigation-menu"
      data-control-family="popup"
      data-popup-kind="navigation-menu"
      data-slot="root"
      className={cn("cui-popup relative flex max-w-max flex-1 items-center justify-center", className)}
      {...props}
    >
      {children}
    </NavigationMenuPrimitive.Root>
  );
}

export function NavigationMenuList({ className, ref, ...props }: NavigationMenuListProps) {
  const groupRef = useMergedRefs(keepRingOnKeyboardFocus, ref);
  return (
    <NavigationMenuPanelContext.Provider value={false}>
      <NavigationMenuPrimitive.List
        ref={groupRef}
        data-control-ui="navigation-menu"
        data-control-family="popup"
        data-popup-kind="navigation-menu"
        data-slot="list"
        className={cn("cui-popup flex flex-1 list-none items-center justify-center", className)}
        {...props}
      />
    </NavigationMenuPanelContext.Provider>
  );
}

export function NavigationMenuItem({ className, ...props }: NavigationMenuItemProps) {
  return (
    <NavigationMenuPrimitive.Item
      data-control-ui="navigation-menu"
      data-control-family="popup"
      data-popup-kind="navigation-menu"
      data-slot="item"
      className={cn("cui-popup relative", className)}
      {...props}
    />
  );
}

function NavigationMenuChevronIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NavigationMenuTrigger({ className, children, ...props }: NavigationMenuTriggerProps) {
  const ChevronDownGlyph = useSkinIcon("chevronDown", NavigationMenuChevronIcon);
  return (
    <NavigationMenuPrimitive.Trigger
      data-control-ui="navigation-menu"
      data-control-family="button"
      data-slot="trigger"
      data-control="true"
      data-cursor="default"
      data-size="sm"
      data-variant="quiet"
      data-tone="neutral"
      data-shape="default"
      className={cn("cui-button inline-flex select-none items-center", className)}
      {...props}
    >
      {children}
      <NavigationMenuPrimitive.Icon
        data-control-ui="navigation-menu"
        data-control-family="popup"
        className="cui-popup"
        data-popup-kind="navigation-menu"
        data-slot="icon"
      >
        <ChevronDownGlyph aria-hidden="true" />
      </NavigationMenuPrimitive.Icon>
    </NavigationMenuPrimitive.Trigger>
  );
}

export function NavigationMenuContent({ className, children, ...props }: NavigationMenuContentProps) {
  return (
    <NavigationMenuPrimitive.Content
      data-control-ui="navigation-menu"
      data-control-family="popup"
      data-popup-kind="navigation-menu"
      data-slot="content"
      className={cn(
        "cui-popup h-full max-h-[var(--available-height)] w-full overflow-y-auto overscroll-contain p-[var(--popover-padding)]",
        className,
      )}
      {...props}
    >
      <NavigationMenuPanelContext.Provider value={true}>{children}</NavigationMenuPanelContext.Provider>
    </NavigationMenuPrimitive.Content>
  );
}

export function NavigationMenuLink({ className, active, children, ...props }: NavigationMenuLinkProps) {
  const inPanel = use(NavigationMenuPanelContext);

  if (!inPanel) {
    return (
      <NavigationMenuPrimitive.Link
        data-control-ui="navigation-menu"
        data-control-family="button"
        data-slot="list-link"
        data-control="true"
        data-size="sm"
        data-variant="quiet"
        data-tone="neutral"
        data-shape="default"
        data-active={active ? "true" : undefined}
        active={active}
        className={cn("cui-button inline-flex select-none items-center", className)}
        {...props}
      >
        {children}
      </NavigationMenuPrimitive.Link>
    );
  }

  return (
    <NavigationMenuPrimitive.Link
      data-control-ui="navigation-menu"
      data-popup-kind="navigation-menu"
      data-slot="link"
      data-control-family="popup"
      data-popup-part="navigation-link"
      active={active}
      className={cn("cui-popup block select-none", className)}
      {...props}
    >
      {children}
    </NavigationMenuPrimitive.Link>
  );
}

const viewportCollisionPadding = { top: 5, bottom: 5, left: 16, right: 16 };
const viewportCollisionAvoidance: NavigationMenuViewportProps["collisionAvoidance"] = { side: "none" };

export function NavigationMenuViewport({
  className,
  side,
  sideOffset = 8,
  align,
  alignOffset,
  collisionBoundary,
  collisionPadding = viewportCollisionPadding,
  collisionAvoidance = viewportCollisionAvoidance,
  ...props
}: NavigationMenuViewportProps) {
  const skin = useSkin();
  const positionerStyle: NavigationMenuPositionerStyle = { "--_navigation-menu-side-offset": `${sideOffset}px` };
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        data-control-ui="navigation-menu"
        data-control-family="popup"
        data-popup-kind="navigation-menu"
        data-slot="positioner"
        {...skinScopeAttributes(skin)}
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        style={positionerStyle}
        className="cui-popup z-(--z-popup) h-[var(--positioner-height)] max-h-[var(--available-height)] w-[var(--positioner-width)] max-w-[var(--available-width)]"
      >
        <NavigationMenuPrimitive.Popup
          data-control-ui="navigation-menu"
          data-control-family="popup"
          data-popup-kind="navigation-menu"
          data-slot="popup"
          className="cui-popup relative h-[var(--popup-height)] max-h-[var(--available-height)] w-[var(--popup-width)]"
        >
          <NavigationMenuPrimitive.Viewport
            data-control-ui="navigation-menu"
            data-popup-kind="navigation-menu"
            data-slot="viewport"
            data-surface="floating"
            data-control-family="popup"
            data-popup-part="surface"
            className={cn("cui-popup relative h-full w-full overflow-hidden", className)}
            {...props}
          />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
}
