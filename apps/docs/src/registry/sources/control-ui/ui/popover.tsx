"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { useRender } from "@base-ui/react/use-render";
import { type ComponentProps, type CSSProperties, createContext, useContext, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { RenderProp } from "@/components/control-ui/control-props";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn, stateClassName } from "@/components/control-ui/lib/cn";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { skinScopeAttributes } from "@/components/control-ui/skin";
import { useSkin } from "@/components/control-ui/skin-provider";

export const popoverContentPaddings = ["default", "sm", "none"] as const;

export type PopoverContentPadding = (typeof popoverContentPaddings)[number];

export type PopoverContentProps = Omit<ComponentProps<typeof PopoverPrimitive.Popup>, "style"> &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "side" | "sideOffset" | "align" | "alignOffset" | "anchor" | "collisionBoundary" | "collisionPadding" | "collisionAvoidance"
  > & {
    padding?: PopoverContentPadding;
    style?: CSSProperties & PopupKnobStyle;
  };

type PopoverAnchorContextValue = { anchor: Element | null; setAnchor: (anchor: Element | null) => void };

const PopoverAnchorContext = createContext<PopoverAnchorContextValue | null>(null);

export type PopoverProps<Payload = unknown> = PopoverPrimitive.Root.Props<Payload>;

export function Popover<Payload>(props: PopoverProps<Payload>) {
  const [anchor, setAnchor] = useState<Element | null>(null);
  const anchorContext = useMemo(() => ({ anchor, setAnchor }), [anchor]);
  return (
    <PopoverAnchorContext value={anchorContext}>
      <PopoverPrimitive.Root {...props} />
    </PopoverAnchorContext>
  );
}

export type PopoverTriggerProps = ComponentProps<typeof PopoverPrimitive.Trigger> & { style?: CSSProperties & PopupKnobStyle };

export function PopoverTrigger({ className, ...props }: PopoverTriggerProps) {
  return (
    <PopoverPrimitive.Trigger data-control-ui="popover" data-popup-kind="popover" data-slot="trigger" className={className} {...props} />
  );
}

export type PopoverAnchorProps = ComponentProps<"div"> & { render?: RenderProp<ComponentProps<"div">> };

/** The element the popup positions against instead of its trigger. Renders a `div`; pass `render` to anchor an element you already have. */
export function PopoverAnchor({ render, ref, ...props }: PopoverAnchorProps) {
  const context = useContext(PopoverAnchorContext);
  if (!context) throw new Error("PopoverAnchor must be used within Popover.");
  return useRender({
    defaultTagName: "div",
    render,
    ref: [ref ?? null, context.setAnchor],
    props: { ...props, "data-control-ui": "popover", "data-popup-kind": "popover", "data-slot": "anchor" },
  });
}

export function PopoverContent({
  className,
  children,
  side = "bottom",
  align = "center",
  sideOffset = 6,
  alignOffset,
  anchor,
  collisionBoundary,
  collisionPadding,
  collisionAvoidance,
  padding = "default",
  ...props
}: PopoverContentProps) {
  const skin = useSkin();
  const anchorContext = useContext(PopoverAnchorContext);
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        {...skinScopeAttributes(skin)}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor ?? anchorContext?.anchor}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        className="z-(--z-popup)"
      >
        <PopoverPrimitive.Popup
          data-control-ui="popover"
          data-popup-kind="popover"
          data-slot="content"
          data-surface="floating"
          data-control-family="popup"
          data-popup-part="surface"
          data-padding={padding}
          className={stateClassName("cui-popup w-72", className)}
          {...props}
        >
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

export type PopoverViewportProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function PopoverViewport({ className, children, ref, ...props }: PopoverViewportProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRefs(viewportRef, ref);
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;
    const updateHeight = () => viewport.style.setProperty("--_popover-viewport-height", `${content.offsetHeight}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      data-control-ui="popover"
      data-control-family="popup"
      data-popup-kind="popover"
      data-slot="viewport"
      className={cn("cui-popup", className)}
      {...props}
      ref={mergedRef}
    >
      <div
        data-control-ui="popover"
        data-control-family="popup"
        className="cui-popup"
        data-popup-kind="popover"
        data-slot="viewport-content"
        ref={contentRef}
      >
        {children}
      </div>
    </div>
  );
}

export type PopoverHeaderProps = ComponentProps<"div"> & { style?: CSSProperties & PopupKnobStyle };

export function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return (
    <div
      data-control-ui="popover"
      data-control-family="popup"
      data-popup-kind="popover"
      data-slot="header"
      className={cn("cui-popup grid grid-cols-1", className)}
      {...props}
    />
  );
}

export type PopoverTitleProps = ComponentProps<typeof PopoverPrimitive.Title> & { style?: CSSProperties & PopupKnobStyle };

export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <PopoverPrimitive.Title
      data-control-ui="popover"
      data-control-family="popup"
      data-popup-kind="popover"
      data-slot="title"
      className={stateClassName("cui-popup", className)}
      {...props}
    />
  );
}

export type PopoverDescriptionProps = ComponentProps<typeof PopoverPrimitive.Description> & { style?: CSSProperties & PopupKnobStyle };

export function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <PopoverPrimitive.Description
      data-control-ui="popover"
      data-control-family="popup"
      data-popup-kind="popover"
      data-slot="description"
      className={stateClassName("cui-popup", className)}
      {...props}
    />
  );
}

export type PopoverCloseProps = ComponentProps<typeof PopoverPrimitive.Close> & { style?: CSSProperties & PopupKnobStyle };

export function PopoverClose({ className, ...props }: PopoverCloseProps) {
  return <PopoverPrimitive.Close data-control-ui="popover" data-popup-kind="popover" data-slot="close" className={className} {...props} />;
}
