"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type {
  ComponentProps,
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  ReactNode,
  PointerEvent as ReactPointerEvent,
  RefObject,
} from "react";
import { createContext, use, useEffect, useEffectEvent, useId, useRef, useState } from "react";
import { useIsMobile } from "@/components/control-ui/hooks/use-mobile";
import type { ButtonKnobStyle } from "@/components/control-ui/knob-contracts/button-knobs";
import type { DockablePanelKnobStyle } from "@/components/control-ui/knob-contracts/dockable-panel-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { releaseCapture } from "@/components/control-ui/lib/pointer-capture";
import type { SkinIconComponent, SkinIconName, SkinIconProps } from "@/components/control-ui/skin";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";
import { Drawer, DrawerBody, DrawerContent } from "@/components/control-ui/ui/drawer";
import { LiveStatus } from "@/components/control-ui/ui/live-status";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";
import type { HeadingLevel } from "@/components/control-ui/ui/typography";
import {
  clampDockablePanelPosition,
  type DockablePanelPosition,
  dockablePanelOrigin,
  dockablePanelSideAt,
  dockablePanelSideForKey,
  oppositeDockablePanelSide,
} from "./dockable-panel-geometry";

export type DockablePanelPlacement = "left" | "right";

export type DockablePanelProps = Omit<ComponentProps<"aside">, "onChange" | "style"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: DockablePanelPlacement;
  defaultPlacement?: DockablePanelPlacement;
  onPlacementChange?: (placement: DockablePanelPlacement) => void;
  finalFocus?: RefObject<HTMLElement | null>;
  dockedAnnouncement?: (placement: DockablePanelPlacement) => string;
  style?: CSSProperties & DockablePanelKnobStyle;
};

export type DockablePanelHeaderProps = Omit<ComponentProps<"div">, "style"> & {
  style?: CSSProperties & DockablePanelKnobStyle;
};

export type DockablePanelDragHandleProps = Omit<ComponentProps<"div">, "style"> & {
  dragLabel?: string;
  dockHintLabel?: string;
  style?: CSSProperties & DockablePanelKnobStyle;
};

export type DockablePanelTitleProps = Omit<ComponentProps<"h2">, "style" | "id"> & {
  headingLevel?: HeadingLevel;
  style?: CSSProperties & DockablePanelKnobStyle;
};

export type DockablePanelActionsProps = ComponentProps<"div"> & { style?: CSSProperties & DockablePanelKnobStyle };

export type DockablePanelToggleProps = Omit<Omit<ComponentProps<"button">, "children"> & { children?: ReactNode }, "style"> & {
  style?: CSSProperties & ButtonKnobStyle;
};

export type DockablePanelDockProps = Omit<
  Omit<ComponentProps<"button">, "children"> & {
    placement: DockablePanelPlacement;
    children?: ReactNode;
  },
  "style"
> & { style?: CSSProperties & ButtonKnobStyle };

export type DockablePanelCloseProps = Omit<Omit<ComponentProps<"button">, "children"> & { children?: ReactNode }, "style"> & {
  style?: CSSProperties & ButtonKnobStyle;
};

export type DockablePanelContentPadding = "default" | "none";

export type DockablePanelContentProps = ComponentProps<"div"> & {
  padding?: DockablePanelContentPadding;
  style?: CSSProperties & DockablePanelKnobStyle;
};

type DockablePanelContextValue = {
  close: () => void;
  isMobile: boolean;
  placement: DockablePanelPlacement;
  setPlacement: (placement: DockablePanelPlacement) => void;
  togglePlacement: () => void;
  titleId: string;
  dragHandleProps: {
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerUp: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerCancel: (event: ReactPointerEvent<HTMLElement>) => void;
  };
};

type DockablePanelDrag = {
  position: DockablePanelPosition;
  side: DockablePanelPlacement;
  dropZones: Record<DockablePanelPlacement, CSSProperties & DockablePanelKnobStyle>;
};

const DockablePanelContext = createContext<DockablePanelContextValue | null>(null);

function useDockablePanelContext() {
  const context = use(DockablePanelContext);
  if (!context) throw new Error("DockablePanel parts must be used inside DockablePanel.");
  return context;
}

function useControllableState<T>(controlled: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = controlled ?? uncontrolled;
  function setValue(next: T) {
    if (controlled === undefined) setUncontrolled(next);
    onChange?.(next);
  }
  return [value, setValue] as const;
}

export function DockablePanel({
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  placement: placementProp,
  defaultPlacement = "right",
  onPlacementChange,
  finalFocus,
  dockedAnnouncement = defaultDockedAnnouncement,
  className,
  style,
  children,
  ref,
  "aria-label": ariaLabel,
  ...props
}: DockablePanelProps) {
  const [open, setOpen] = useControllableState(openProp, defaultOpen, onOpenChange);
  const [placement, setPlacementState] = useControllableState(placementProp, defaultPlacement, onPlacementChange);
  const [drag, setDrag] = useState<DockablePanelDrag | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const isMobile = useIsMobile();
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const dragRef = useRef<{ panel: HTMLElement; pointerId: number; offsetX: number; offsetY: number; side: DockablePanelPlacement } | null>(
    null,
  );
  const returnFocusRef = useRef<Element | null>(null);
  const restoreFocusRef = useRef(false);
  // A close removes the panel, so its detach is the last moment focus is still inside. A change of the caller's `ref` re-attaches
  // the same panel, so only a new one drops the drag that a close cut short.
  const [observeDockedPanel] = useState(() => (panel: HTMLElement | null) => {
    if (!panel) return;
    if (dragRef.current && dragRef.current.panel !== panel) {
      dragRef.current = null;
      setDrag(null);
    }
    return () => {
      restoreFocusRef.current = panel.contains(document.activeElement);
    };
  });
  const dockedPanelRef = useMergedRefs(panelRef, observeDockedPanel, ref);
  const drawerRef = useMergedRefs<HTMLElement>(ref, undefined);

  const restoreFocus = useEffectEvent(() => {
    if (isMobile) return;
    const target = finalFocus?.current ?? returnFocusRef.current;
    if (target instanceof HTMLElement && target.isConnected) target.focus();
  });

  useEffect(() => {
    if (open) {
      returnFocusRef.current = document.activeElement;
      return;
    }
    if (!restoreFocusRef.current) return;
    restoreFocusRef.current = false;
    restoreFocus();
  }, [open]);

  function setPlacement(next: DockablePanelPlacement) {
    if (next === placement) return;
    setPlacementState(next);
    setAnnouncement(dockedAnnouncement(next));
  }

  function togglePlacement() {
    setPlacement(oppositeDockablePanelSide(placement));
  }

  function close() {
    setOpen(false);
  }

  function finishDrag(event: ReactPointerEvent<HTMLElement>, shouldDock: boolean) {
    const finished = dragRef.current;
    if (finished?.pointerId !== event.pointerId) return;
    releaseCapture(event.currentTarget, event.pointerId);
    if (shouldDock) setPlacement(finished.side);
    dragRef.current = null;
    setDrag(null);
  }

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    if (event.button !== 0 || isMobile) return;
    const panel = panelRef.current;
    const container = panel?.offsetParent;
    if (!(container instanceof HTMLElement) || !panel) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const panelRect = panel.getBoundingClientRect();
    const origin = dockablePanelOrigin(container);
    dragRef.current = {
      panel,
      pointerId: event.pointerId,
      offsetX: event.clientX - panelRect.left,
      offsetY: event.clientY - panelRect.top,
      side: placement,
    };
    // Drop zones are siblings of the panel, so the knobs declared on its root never inherit to them.
    const panelStyle = getComputedStyle(panel);
    const top = panelRect.top - origin.y;
    const left = panelRect.left - origin.x;
    const inset = placement === "left" ? left : container.clientWidth - left - panelRect.width;
    const dropZone = {
      top,
      width: panelRect.width,
      height: panelRect.height,
      "--cui-dockable-panel-radius": panelStyle.getPropertyValue("--cui-dockable-panel-radius"),
      "--cui-dockable-panel-border-width": panelStyle.getPropertyValue("--cui-dockable-panel-border-width"),
      "--cui-dockable-panel-drop-zone-background": panelStyle.getPropertyValue("--cui-dockable-panel-drop-zone-background"),
      "--cui-dockable-panel-drop-zone-active-background": panelStyle.getPropertyValue("--cui-dockable-panel-drop-zone-active-background"),
      "--cui-dockable-panel-drop-zone-active-border-color": panelStyle.getPropertyValue(
        "--cui-dockable-panel-drop-zone-active-border-color",
      ),
    } satisfies CSSProperties & DockablePanelKnobStyle;
    setDrag({
      position: { x: left, y: top },
      side: placement,
      dropZones: { left: { ...dropZone, left: inset }, right: { ...dropZone, right: inset } },
    });
  }

  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    const active = dragRef.current;
    const panel = panelRef.current;
    const container = panel?.offsetParent;
    if (!active || active.pointerId !== event.pointerId || !(container instanceof HTMLElement) || !panel) return;

    const origin = dockablePanelOrigin(container);
    const side = dockablePanelSideAt(event.clientX - origin.x - container.scrollLeft, container.clientWidth);
    active.side = side;
    const visible = clampDockablePanelPosition(
      {
        x: event.clientX - origin.x - container.scrollLeft - active.offsetX,
        y: event.clientY - origin.y - container.scrollTop - active.offsetY,
      },
      { width: container.clientWidth, height: container.clientHeight },
      { width: panel.offsetWidth, height: panel.offsetHeight },
    );
    const position = { x: visible.x + container.scrollLeft, y: visible.y + container.scrollTop };
    setDrag((current) => (current ? { ...current, position, side } : current));
  }

  function onPointerUp(event: ReactPointerEvent<HTMLElement>) {
    finishDrag(event, true);
  }

  function onPointerCancel(event: ReactPointerEvent<HTMLElement>) {
    finishDrag(event, false);
  }

  const context: DockablePanelContextValue = {
    close,
    isMobile,
    placement,
    setPlacement,
    togglePlacement,
    titleId,
    dragHandleProps: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel },
  };

  const labelProps = ariaLabel === undefined ? { "aria-label": "Dockable panel", "aria-labelledby": titleId } : { "aria-label": ariaLabel };

  if (isMobile) {
    return (
      <DockablePanelContext.Provider value={context}>
        <Drawer open={open} onOpenChange={setOpen} side="bottom">
          <DrawerContent
            ref={drawerRef}
            data-dockable-panel-root=""
            data-placement={placement}
            variant="floating"
            surface="card"
            finalFocus={finalFocus}
            {...labelProps}
            className={cn("max-h-[min(82vh,42rem)] gap-0 overflow-hidden", className)}
            style={style}
            {...props}
          >
            <DrawerBody padding="none" className="gap-0">
              {children}
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </DockablePanelContext.Provider>
    );
  }

  if (!open) return null;

  return (
    <DockablePanelContext.Provider value={context}>
      {drag ? (
        <>
          <DockablePanelDropZone side="left" active={drag.side === "left"} style={drag.dropZones.left} />
          <DockablePanelDropZone side="right" active={drag.side === "right"} style={drag.dropZones.right} />
        </>
      ) : null}
      <aside
        ref={dockedPanelRef}
        data-control-ui="dockable-panel"
        data-control-family="dockable-panel"
        data-slot="root"
        data-surface="panel"
        data-placement={placement}
        data-dragging={drag ? "true" : undefined}
        {...labelProps}
        className={cn(
          "cui-dockable-panel absolute top-3 z-(--z-nav) flex max-h-[calc(100%_-_1.5rem)] w-[min(22rem,calc(50%_-_1.125rem))] flex-col overflow-hidden",
          placement === "left" ? "left-3" : "right-3",
          drag && "select-none",
          className,
        )}
        style={
          drag
            ? {
                ...style,
                top: 0,
                right: "auto",
                bottom: "auto",
                left: 0,
                transform: `translate3d(${drag.position.x}px, ${drag.position.y}px, 0)`,
              }
            : style
        }
        {...props}
      >
        {children}
        <LiveStatus message={announcement} />
      </aside>
    </DockablePanelContext.Provider>
  );
}

export function DockablePanelHeader({ className, ...props }: DockablePanelHeaderProps) {
  return (
    <div
      data-control-ui="dockable-panel"
      data-control-family="dockable-panel"
      data-slot="header"
      className={cn("cui-dockable-panel flex shrink-0 items-center", className)}
      {...props}
    />
  );
}

export function DockablePanelDragHandle({
  className,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  children,
  dragLabel = "Drag panel",
  dockHintLabel = "Drag, or use arrow keys to dock",
  ...props
}: DockablePanelDragHandleProps) {
  const context = useDockablePanelContext();
  const buttonId = useId();
  const hintId = useId();
  if (context.isMobile) {
    return (
      <div
        data-control-ui="dockable-panel"
        data-control-family="dockable-panel"
        data-slot="drag-handle"
        className={cn("cui-dockable-panel flex min-w-0 flex-1 items-center self-stretch", className)}
        {...props}
      >
        {children}
      </div>
    );
  }

  function dockWithKeyboard(event: ReactKeyboardEvent<HTMLButtonElement>) {
    const next = dockablePanelSideForKey(event.key, context.placement);
    if (!next) return;
    event.preventDefault();
    if (!event.repeat) context.setPlacement(next);
  }

  return (
    <div
      data-control-ui="dockable-panel"
      data-control-family="dockable-panel"
      data-slot="drag-handle"
      className={cn(
        "cui-dockable-panel relative flex min-w-0 flex-1 cursor-grab touch-none items-center self-stretch active:cursor-grabbing",
        className,
      )}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!event.defaultPrevented) context.dragHandleProps.onPointerDown(event);
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (!event.defaultPrevented) context.dragHandleProps.onPointerMove(event);
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        if (!event.defaultPrevented) context.dragHandleProps.onPointerUp(event);
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        if (!event.defaultPrevented) context.dragHandleProps.onPointerCancel(event);
      }}
      {...props}
    >
      {children}
      <button
        id={buttonId}
        type="button"
        data-control-ui="dockable-panel"
        data-control-family="dockable-panel"
        data-slot="drag-button"
        aria-label={dragLabel}
        aria-labelledby={`${buttonId} ${context.titleId}`}
        aria-describedby={hintId}
        aria-keyshortcuts="ArrowLeft ArrowRight Enter Space"
        className="cui-dockable-panel pointer-events-none absolute inset-0"
        onKeyDown={dockWithKeyboard}
        onClick={context.togglePlacement}
      />
      <span id={hintId} hidden>
        {dockHintLabel}
      </span>
    </div>
  );
}

export function DockablePanelTitle({ headingLevel = 2, className, children, ...props }: DockablePanelTitleProps) {
  const { titleId } = useDockablePanelContext();
  const Heading: `h${HeadingLevel}` = `h${headingLevel}`;
  return (
    <Heading
      data-control-ui="dockable-panel"
      data-control-family="dockable-panel"
      data-slot="title"
      className={cn("cui-dockable-panel truncate", className)}
      title={typeof children === "string" ? children : undefined}
      {...props}
      id={titleId}
    >
      {children}
    </Heading>
  );
}

export function DockablePanelActions({ className, ...props }: DockablePanelActionsProps) {
  return (
    <div
      data-control-ui="dockable-panel"
      data-control-family="dockable-panel"
      data-slot="actions"
      className={cn("cui-dockable-panel ms-auto flex shrink-0 items-center", className)}
      {...props}
    />
  );
}

export function DockablePanelToggle({ className, children, "aria-label": ariaLabel, onClick, ...props }: DockablePanelToggleProps) {
  const { isMobile, placement, togglePlacement } = useDockablePanelContext();
  if (isMobile) return null;
  const target = oppositeDockablePanelSide(placement);
  const label = ariaLabel ?? `Move panel to ${target}`;
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      iconOnly
      aria-label={label}
      title={label}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) togglePlacement();
      }}
      {...props}
    >
      {children ?? <MoveIcon placement={target} />}
    </Button>
  );
}

export function DockablePanelDock({
  placement: nextPlacement,
  className,
  children,
  "aria-label": ariaLabel,
  onClick,
  ...props
}: DockablePanelDockProps) {
  const { isMobile, placement, setPlacement } = useDockablePanelContext();
  if (isMobile) return null;
  const label = ariaLabel ?? `Dock panel ${nextPlacement}`;
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      iconOnly
      active={placement === nextPlacement}
      aria-pressed={placement === nextPlacement}
      aria-label={label}
      title={label}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) setPlacement(nextPlacement);
      }}
      {...props}
    >
      {children ?? <PlacementIcon placement={nextPlacement} />}
    </Button>
  );
}

export function DockablePanelClose({
  className,
  children,
  "aria-label": ariaLabel = "Close panel",
  onClick,
  ...props
}: DockablePanelCloseProps) {
  const { close } = useDockablePanelContext();
  const CloseGlyph = useSkinIcon("close", DockablePanelCloseIcon);
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      iconOnly
      aria-label={ariaLabel}
      title={ariaLabel}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) close();
      }}
      {...props}
    >
      {children ?? <CloseGlyph className="size-4" aria-hidden="true" />}
    </Button>
  );
}

export function DockablePanelContent({ padding = "default", className, ...props }: DockablePanelContentProps) {
  return (
    <ScrollArea className="min-h-0 flex-1" lockAxis="x">
      <div
        data-control-ui="dockable-panel"
        data-control-family="dockable-panel"
        data-slot="content"
        data-padding={padding}
        className={cn("cui-dockable-panel", className)}
        {...props}
      />
    </ScrollArea>
  );
}

function DockablePanelDropZone({
  side,
  active,
  style,
}: {
  side: "left" | "right";
  active: boolean;
  style?: CSSProperties & DockablePanelKnobStyle;
}) {
  return (
    <div
      data-control-ui="dockable-panel"
      data-control-family="dockable-panel"
      data-slot="drop-zone"
      data-surface="panel"
      data-side={side}
      data-active={active ? "true" : undefined}
      className="cui-dockable-panel pointer-events-none absolute z-(--z-sticky)"
      style={style}
    />
  );
}

function defaultDockedAnnouncement(placement: DockablePanelPlacement) {
  return `Panel docked ${placement}.`;
}

function DockPanelLeftIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M6 2.75v10.5" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function DockPanelRightIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M10 2.75v10.5" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

const placementIcons = {
  left: { name: "panelLeft", fallback: DockPanelLeftIcon },
  right: { name: "panelRight", fallback: DockPanelRightIcon },
} satisfies Record<DockablePanelPlacement, { name: SkinIconName; fallback: SkinIconComponent }>;

function PlacementIcon({ placement }: { placement: DockablePanelPlacement }) {
  const placementIcon = placementIcons[placement];
  const PlacementGlyph = useSkinIcon(placementIcon.name, placementIcon.fallback);
  return <PlacementGlyph className="size-4" aria-hidden="true" />;
}

const moveIcons = {
  left: { name: "arrowLeft", fallback: ArrowLeftIcon },
  right: { name: "arrowRight", fallback: ArrowRightIcon },
} satisfies Record<DockablePanelPlacement, { name: SkinIconName; fallback: SkinIconComponent }>;

function MoveIcon({ placement }: { placement: DockablePanelPlacement }) {
  const moveIcon = moveIcons[placement];
  const MoveGlyph = useSkinIcon(moveIcon.name, moveIcon.fallback);
  return <MoveGlyph className="size-4" aria-hidden="true" />;
}

function DockablePanelCloseIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="m4.5 4.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
