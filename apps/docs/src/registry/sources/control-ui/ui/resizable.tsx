"use client";

import type { ComponentProps, CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent, Ref, RefObject } from "react";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Group, Panel, Separator } from "react-resizable-panels";
import type { ResizableKnobStyle } from "@/components/control-ui/knob-contracts/resizable-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { holdOffscreenBranches } from "@/components/control-ui/lib/offscreen-branches";
import type { SkinIconProps } from "@/components/control-ui/skin";
import { useSkinIcon } from "@/components/control-ui/skin-provider";

export type ResizableLayout = { [panelId: string]: number };

export type ResizablePanelGroupVariant = "framed" | "nested";

export type ResizablePanelGroupLayout = "resizable" | "static" | "contents";

export type ResizableHandleVariant = "solid" | "hover";

export type ResizablePanelGroupProps = Omit<ComponentProps<"div">, "style"> & {
  orientation?: "horizontal" | "vertical";
  variant?: ResizablePanelGroupVariant;
  layout?: ResizablePanelGroupLayout;
  defaultLayout?: ResizableLayout;
  disableCursor?: boolean;
  disabled?: boolean;
  onLayoutChange?: (layout: ResizableLayout) => void;
  onLayoutChanged?: (layout: ResizableLayout, meta: { isUserInteraction: boolean }) => void;
  style?: CSSProperties & ResizableKnobStyle;
};

export type ResizablePanelSize = { asPercentage: number; inPixels: number };

export interface ResizablePanelHandle {
  collapse: () => void;
  expand: () => void;
  getSize: () => ResizablePanelSize;
  isCollapsed: () => boolean;
  resize: (size: number | string) => void;
}

export type ResizablePanelProps = Omit<ComponentProps<"div">, "onResize"> & {
  defaultSize?: number | string;
  minSize?: number | string;
  maxSize?: number | string;
  collapsible?: boolean;
  collapsedSize?: number | string;
  groupResizeBehavior?: "preserve-relative-size" | "preserve-pixel-size";
  disabled?: boolean;
  panelRef?: Ref<ResizablePanelHandle>;
  onResize?: (size: ResizablePanelSize, id: string | number | undefined, prevSize: ResizablePanelSize | undefined) => void;
} & { style?: CSSProperties & ResizableKnobStyle };

export type ResizableHandleProps = Omit<ComponentProps<"div">, "role" | "tabIndex" | "style"> & {
  variant?: ResizableHandleVariant;
  withHandle?: boolean;
  disabled?: boolean;
  disableDoubleClick?: boolean;
  style?: CSSProperties & ResizableKnobStyle;
};

export type ResizableFloatingPanelSide = "left" | "right";

export type ResizableSeparatorState = "inactive" | "hover" | "focus" | "active" | "disabled";

type ResizableFloatingPanelStyle = CSSProperties & ResizableKnobStyle & { "--resizable-floating-width"?: string };

export type ResizableFloatingPanelProps = Omit<ComponentProps<"div">, "style"> & {
  side?: ResizableFloatingPanelSide;
  size?: number;
  defaultSize?: number;
  onSizeChange?: (size: number) => void;
  minSize?: number;
  maxSize?: number;
  handleVariant?: ResizableHandleVariant;
  handleLabel?: string;
  getAriaValueText?: (size: number) => string;
  style?: ResizableFloatingPanelStyle;
};

type Orientation = "horizontal" | "vertical";
type ResizableGroupContextValue = { orientation: Orientation; disableCursor: boolean };
const ResizableGroupContext = createContext<ResizableGroupContextValue>({ orientation: "horizontal", disableCursor: false });

type FloatingResizeSession = { pointerId: number; startX: number; startSize: number; size: number };

const FLOATING_KEYBOARD_STEP_PX = 10;
const FLOATING_ARROW_DIRECTIONS: Partial<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

// react-resizable-panels keeps the first elementRef it sees and ignores its cleanup, so a caller's ref attaches here instead.
function useElementRef(ref: Ref<HTMLDivElement> | undefined, handleRef?: Ref<HTMLDivElement>) {
  const elementRef = useRef<HTMLDivElement>(null);
  const attach = useMergedRefs(handleRef, ref);
  useLayoutEffect(() => attach(elementRef.current), [attach]);
  return elementRef;
}

/** Keeps the handle's cursor while a drag leaves it, and keeps iframes under the pointer from taking the drag over. */
function coverPage(handle: HTMLElement) {
  const cover = handle.ownerDocument.createElement("div");
  cover.popover = "manual";
  cover.setAttribute("aria-hidden", "true");
  cover.dataset.resizeCursor = "";
  cover.style.cssText =
    "position: fixed; inset: 0; z-index: var(--z-popup); width: auto; height: auto; margin: 0; padding: 0; border: 0; background: transparent";
  cover.style.cursor = getComputedStyle(handle).cursor;
  handle.ownerDocument.body.append(cover);
  if ("showPopover" in cover) cover.showPopover();
  return () => cover.remove();
}

function useHandleDrag(handleRef: RefObject<HTMLDivElement | null>, disableCursor: boolean) {
  useEffect(() => {
    const handle = handleRef.current;
    if (!handle) return;
    let endDrag: (() => void) | undefined;
    const startDrag = () => {
      const letBranchesFollow = holdOffscreenBranches(handle.parentElement);
      const uncoverPage = disableCursor ? undefined : coverPage(handle);
      return () => {
        uncoverPage?.();
        letBranchesFollow();
      };
    };
    const syncDrag = () => {
      const isDragging = handle.getAttribute("data-separator") === "active";
      if (isDragging === (endDrag !== undefined)) return;
      endDrag?.();
      endDrag = isDragging ? startDrag() : undefined;
    };
    const observer = new MutationObserver(syncDrag);
    observer.observe(handle, { attributes: true, attributeFilter: ["data-separator"] });
    syncDrag();
    return () => {
      observer.disconnect();
      endDrag?.();
    };
  }, [handleRef, disableCursor]);
}

export function ResizablePanelGroup({
  className,
  orientation = "horizontal",
  variant = "framed",
  layout = "resizable",
  disabled = false,
  disableCursor = false,
  children,
  ref,
  ...props
}: ResizablePanelGroupProps) {
  const elementRef = useElementRef(ref);
  return (
    <ResizableGroupContext.Provider value={{ orientation, disableCursor }}>
      <Group
        data-control-ui="resizable"
        data-control-family="resizable"
        data-slot="panel-group"
        data-surface="panel"
        data-variant={variant}
        data-layout={layout}
        orientation={orientation}
        disabled={disabled || layout !== "resizable"}
        disableCursor
        className={cn("cui-resizable flex h-full w-full", className)}
        elementRef={elementRef}
        {...props}
      >
        {children}
      </Group>
    </ResizableGroupContext.Provider>
  );
}

export function ResizablePanel({ className, ref, ...props }: ResizablePanelProps) {
  const elementRef = useElementRef(ref);
  return (
    <Panel
      data-control-ui="resizable"
      data-control-family="resizable"
      data-slot="panel"
      className={cn("cui-resizable", className)}
      elementRef={elementRef}
      {...props}
    />
  );
}

export function ResizableHandle({
  className,
  variant = "solid",
  withHandle,
  children,
  "aria-label": ariaLabel = "Resize panel",
  ref,
  ...props
}: ResizableHandleProps) {
  const { orientation, disableCursor } = useContext(ResizableGroupContext);
  const handleRef = useRef<HTMLDivElement>(null);
  const elementRef = useElementRef(ref, handleRef);
  useHandleDrag(handleRef, disableCursor);
  const GripVerticalGlyph = useSkinIcon("gripVertical", ResizableGripIcon);
  const axis = orientation === "horizontal" ? "vertical" : "horizontal";
  return (
    <Separator
      data-control-ui="resizable"
      data-control-family="resizable"
      data-slot="handle"
      data-variant={variant}
      data-axis={axis}
      data-cursor={disableCursor ? "none" : undefined}
      className={cn("cui-resizable relative flex items-center justify-center", axis === "vertical" ? "w-px" : "h-px", className)}
      aria-label={ariaLabel}
      {...props}
      elementRef={elementRef}
    >
      {withHandle ? (
        <span
          data-control-ui="resizable"
          data-control-family="resizable"
          data-slot="handle-grip"
          data-variant={variant}
          data-axis={axis}
          className="cui-resizable absolute top-1/2 left-1/2 z-(--z-raised) flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        >
          <GripVerticalGlyph aria-hidden="true" className={axis === "horizontal" ? "rotate-90" : undefined} />
        </span>
      ) : null}
      {children}
    </Separator>
  );
}

export function ResizableFloatingPanel({
  side = "right",
  size: controlledSize,
  defaultSize = 280,
  onSizeChange,
  minSize = 160,
  maxSize = 640,
  handleVariant = "hover",
  handleLabel = "Resize panel",
  getAriaValueText = (value) => `${value} pixels`,
  className,
  style,
  children,
  ...props
}: ResizableFloatingPanelProps) {
  const [uncontrolledSize, setUncontrolledSize] = useState(defaultSize);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [resizing, setResizing] = useState(false);
  const handleRef = useRef<HTMLDivElement>(null);
  useHandleDrag(handleRef, false);
  const resizeRef = useRef<FloatingResizeSession | null>(null);
  const size = controlledSize ?? uncontrolledSize;
  const growthPerPointerPx = side === "right" ? -1 : 1;

  function changeSize(next: number, current = size) {
    const clamped = Math.round(Math.min(Math.max(next, minSize), maxSize));
    if (clamped === current) return current;
    if (controlledSize === undefined) setUncontrolledSize(clamped);
    onSizeChange?.(clamped);
    return clamped;
  }

  function beginResize(event: ReactPointerEvent<HTMLDivElement>) {
    const panel = event.currentTarget.parentElement;
    if (!panel || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true, focusVisible: false });
    event.currentTarget.setPointerCapture(event.pointerId);
    resizeRef.current = { pointerId: event.pointerId, startX: event.clientX, startSize: panel.getBoundingClientRect().width, size };
    setResizing(true);
  }

  function updateResize(event: ReactPointerEvent<HTMLDivElement>) {
    const session = resizeRef.current;
    if (session?.pointerId !== event.pointerId) return;
    session.size = changeSize(session.startSize + (event.clientX - session.startX) * growthPerPointerPx, session.size);
  }

  function endResize(event: ReactPointerEvent<HTMLDivElement>) {
    if (resizeRef.current?.pointerId !== event.pointerId) return;
    resizeRef.current = null;
    setResizing(false);
  }

  function resizeWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const arrowDirection = FLOATING_ARROW_DIRECTIONS[event.key];
    const step = event.shiftKey ? FLOATING_KEYBOARD_STEP_PX * 5 : FLOATING_KEYBOARD_STEP_PX;
    if (arrowDirection) changeSize(size + arrowDirection * step * growthPerPointerPx);
    else if (event.key === "Home") changeSize(minSize);
    else if (event.key === "End") changeSize(maxSize);
    else return;
    event.preventDefault();
  }

  let separatorState: ResizableSeparatorState = "inactive";
  if (resizing) separatorState = "active";
  else if (focused) separatorState = "focus";
  else if (hovered) separatorState = "hover";

  const panelStyle: ResizableFloatingPanelStyle = { ...style, "--resizable-floating-width": `${size}px` };

  return (
    <div
      {...props}
      data-control-ui="resizable"
      data-control-family="resizable"
      data-slot="floating"
      data-side={side}
      className={cn(
        "cui-resizable absolute inset-y-2 isolate flex w-(--resizable-floating-width) max-w-[calc(100%-1rem)] flex-col",
        side === "right" ? "right-2" : "left-2",
        className,
      )}
      style={panelStyle}
    >
      <div
        aria-hidden="true"
        data-control-ui="resizable"
        data-control-family="popup"
        data-popup-kind="resizable"
        data-popup-part="surface"
        data-popup-static=""
        data-surface="floating"
        data-slot="surface"
        className="cui-popup pointer-events-none absolute inset-0 -z-1"
      />
      {children}
      {/* biome-ignore lint/a11y/useSemanticElements: focusable window splitter needs pointer and key handlers an <hr> cannot carry */}
      <div
        ref={handleRef}
        role="separator"
        tabIndex={0}
        aria-label={handleLabel}
        aria-orientation="vertical"
        aria-valuenow={size}
        aria-valuemin={minSize}
        aria-valuemax={maxSize}
        aria-valuetext={getAriaValueText(size)}
        data-control-ui="resizable"
        data-control-family="resizable"
        data-slot="handle"
        data-variant={handleVariant}
        data-axis="vertical"
        data-separator={separatorState}
        className={cn(
          "cui-resizable absolute inset-y-0 w-px touch-none after:absolute after:inset-y-0 after:inset-x-[calc((1px_-_var(--target-min))/2)] after:content-['']",
          side === "right" ? "left-0" : "right-0",
        )}
        onPointerDown={beginResize}
        onPointerMove={updateResize}
        onPointerUp={endResize}
        onPointerCancel={endResize}
        onLostPointerCapture={endResize}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={resizeWithKeyboard}
        onDoubleClick={() => changeSize(defaultSize)}
      />
    </div>
  );
}

function ResizableGripIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 6 10" width="6" height="10" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="1" cy="1" r="1" />
      <circle cx="5" cy="1" r="1" />
      <circle cx="1" cy="5" r="1" />
      <circle cx="5" cy="5" r="1" />
      <circle cx="1" cy="9" r="1" />
      <circle cx="5" cy="9" r="1" />
    </svg>
  );
}
