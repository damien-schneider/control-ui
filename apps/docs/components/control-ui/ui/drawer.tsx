"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { type ComponentProps, type CSSProperties, createContext, useContext } from "react";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn, stateClassName } from "@/components/control-ui/lib/cn";
import { popupBackdropStyle } from "@/components/control-ui/popup-parts";
import { skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin } from "@/components/control-ui/skin-provider";

export const drawerSides = ["bottom", "top", "right", "left"] as const;

export type DrawerSide = (typeof drawerSides)[number];

export const drawerBodyPaddings = ["default", "none"] as const;

export type DrawerBodyPadding = (typeof drawerBodyPaddings)[number];

export const drawerContentSurfaces = ["background", "card"] as const;

export type DrawerContentSurface = (typeof drawerContentSurfaces)[number];

export const drawerContentVariants = ["edge", "floating"] as const;

export type DrawerContentVariant = (typeof drawerContentVariants)[number];

const swipeFor: Record<DrawerSide, ComponentProps<typeof DrawerPrimitive.Root>["swipeDirection"]> = {
  bottom: "down",
  top: "up",
  right: "right",
  left: "left",
};

// Every side is a physical edge, like the swipe that dismisses the drawer, so a right-to-left page keeps them together.
const placement: Record<DrawerContentVariant, Record<DrawerSide, { viewport: string; popup: string }>> = {
  edge: {
    bottom: {
      viewport: "items-end justify-center",
      popup: "w-full max-h-[85dvh]",
    },
    top: {
      viewport: "items-start justify-center",
      popup: "w-full max-h-[85dvh]",
    },
    right: {
      viewport: "items-stretch [justify-content:right]",
      popup: "h-full w-3/4 max-w-sm",
    },
    left: {
      viewport: "items-stretch [justify-content:left]",
      popup: "h-full w-3/4 max-w-sm",
    },
  },
  floating: {
    bottom: {
      viewport:
        "items-end justify-center pb-[var(--_drawer-float-gap)] [--_drawer-float-gap:max(--spacing(2),env(safe-area-inset-bottom))]",
      popup: "w-full max-h-[85dvh]",
    },
    top: {
      viewport: "items-start justify-center pt-[var(--_drawer-float-gap)] [--_drawer-float-gap:max(--spacing(2),env(safe-area-inset-top))]",
      popup: "w-full max-h-[85dvh]",
    },
    right: {
      viewport:
        "items-stretch [justify-content:right] pr-[var(--_drawer-float-gap)] [--_drawer-float-gap:max(--spacing(2),env(safe-area-inset-right))]",
      popup: "w-3/4 max-w-sm",
    },
    left: {
      viewport:
        "items-stretch [justify-content:left] pl-[var(--_drawer-float-gap)] [--_drawer-float-gap:max(--spacing(2),env(safe-area-inset-left))]",
      popup: "w-3/4 max-w-sm",
    },
  },
};

// Base UI's viewport is a full-screen layer even when the drawer is not modal; a non-modal drawer drops the
// backdrop and lets clicks through to the page, so the content layers read the root's own modal flag.
const DrawerModalContext = createContext(true);

// The content sits on the edge the root swipes toward unless it names its own side.
const DrawerSideContext = createContext<DrawerSide>("bottom");

export type DrawerProps<Payload = unknown> = DrawerPrimitive.Root.Props<Payload> & { side?: DrawerSide };

export function Drawer<Payload>(props: DrawerProps<Payload>) {
  const { side = "bottom", swipeDirection, modal = true, ...rest } = props;
  return (
    <DrawerModalContext value={modal === true}>
      <DrawerSideContext value={side}>
        <DrawerPrimitive.Root swipeDirection={swipeDirection ?? swipeFor[side]} modal={modal} {...rest} />
      </DrawerSideContext>
    </DrawerModalContext>
  );
}

export type DrawerTriggerProps = ComponentProps<typeof DrawerPrimitive.Trigger> & { style?: CSSProperties & PopupKnobStyle };

export function DrawerTrigger({ className, ...props }: DrawerTriggerProps) {
  return <DrawerPrimitive.Trigger data-control-ui="drawer" data-popup-kind="drawer" data-slot="trigger" className={className} {...props} />;
}

export type DrawerCloseProps = ComponentProps<typeof DrawerPrimitive.Close> & { style?: CSSProperties & PopupKnobStyle };

export function DrawerClose({ className, ...props }: DrawerCloseProps) {
  return <DrawerPrimitive.Close data-control-ui="drawer" data-popup-kind="drawer" data-slot="close" className={className} {...props} />;
}

export type DrawerContentProps = Omit<ComponentProps<typeof DrawerPrimitive.Popup>, "style"> & {
  side?: DrawerSide;
  surface?: DrawerContentSurface;
  variant?: DrawerContentVariant;
  style?: CSSProperties & PopupKnobStyle;
};

export function DrawerContent({
  className,
  children,
  side: sideProp,
  surface = "background",
  variant = "edge",
  style,
  ...props
}: DrawerContentProps) {
  const skin = useSkin();
  const modal = useContext(DrawerModalContext);
  const rootSide = useContext(DrawerSideContext);
  const side = sideProp ?? rootSide;
  const place = placement[variant][side];
  const grabbable = side === "bottom" || side === "top";
  const backdropStyle = popupBackdropStyle(style);
  return (
    <DrawerPrimitive.Portal {...skinScopeAttributes(skin)}>
      {modal ? (
        <DrawerPrimitive.Backdrop
          data-control-ui="drawer"
          data-control-family="popup"
          data-popup-kind="drawer"
          data-popup-part="backdrop"
          data-slot="backdrop"
          className="cui-popup fixed inset-0 z-(--z-overlay)"
          style={backdropStyle}
        />
      ) : null}
      <DrawerPrimitive.Viewport
        data-control-ui="drawer"
        data-control-family="popup"
        data-popup-kind="drawer"
        data-slot="viewport"
        data-side={side}
        data-variant={variant}
        className={cn("cui-popup fixed inset-0 z-(--z-modal) flex", place.viewport, !modal && "pointer-events-none")}
      >
        <DrawerPrimitive.Popup
          aria-modal={modal || undefined}
          data-control-ui="drawer"
          data-control-family="popup"
          data-popup-kind="drawer"
          data-popup-part="surface"
          data-slot="content"
          data-side={side}
          data-surface="modal"
          data-surface-variant={surface}
          data-variant={variant}
          className={stateClassName(cn("cui-popup flex flex-col", place.popup, !modal && "pointer-events-auto"), className)}
          style={style}
          {...props}
        >
          {grabbable ? (
            <div
              data-control-ui="drawer"
              data-control-family="popup"
              data-popup-kind="drawer"
              data-slot="handle"
              className="cui-popup shrink-0"
            />
          ) : null}
          {children}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );
}

export type DrawerHeaderProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      data-control-ui="drawer"
      data-control-family="popup"
      data-popup-kind="drawer"
      data-slot="header"
      className={cn("cui-popup flex shrink-0 flex-col", className)}
      {...props}
    />
  );
}

export type DrawerBodyProps = Omit<ComponentProps<typeof DrawerPrimitive.Content>, "style"> & {
  padding?: DrawerBodyPadding;
  style?: CSSProperties & PopupKnobStyle;
};

export function DrawerBody({ className, padding = "default", ...props }: DrawerBodyProps) {
  return (
    <DrawerPrimitive.Content
      data-control-ui="drawer"
      data-control-family="popup"
      data-popup-kind="drawer"
      data-slot="body"
      data-padding={padding}
      className={stateClassName("cui-popup flex min-h-0 flex-1 flex-col overflow-y-auto", className)}
      {...props}
    />
  );
}

export type DrawerFooterProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function DrawerFooter({ className, ...props }: DrawerFooterProps) {
  return (
    <div
      data-control-ui="drawer"
      data-control-family="popup"
      data-popup-kind="drawer"
      data-slot="footer"
      className={cn("cui-popup mt-auto flex shrink-0 flex-col-reverse sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export type DrawerTitleProps = Omit<ComponentProps<typeof DrawerPrimitive.Title>, "style"> & {
  style?: CSSProperties & PopupKnobStyle;
};

export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <DrawerPrimitive.Title
      data-control-ui="drawer"
      data-control-family="popup"
      data-popup-kind="drawer"
      data-slot="title"
      className={stateClassName("cui-popup", className)}
      {...props}
    />
  );
}

export type DrawerDescriptionProps = Omit<ComponentProps<typeof DrawerPrimitive.Description>, "style"> & {
  style?: CSSProperties & PopupKnobStyle;
};

export function DrawerDescription({ className, ...props }: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      data-control-ui="drawer"
      data-control-family="popup"
      data-popup-kind="drawer"
      data-slot="description"
      className={stateClassName("cui-popup", className)}
      {...props}
    />
  );
}
