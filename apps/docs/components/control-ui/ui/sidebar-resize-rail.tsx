"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, CSSProperties, FocusEvent, KeyboardEvent, MouseEvent, PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { SidebarKnobStyle } from "@/components/control-ui/knob-contracts/sidebar-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { holdOffscreenBranches } from "@/components/control-ui/lib/offscreen-branches";
import { releaseCapture } from "@/components/control-ui/lib/pointer-capture";
import { useSidebar, useSidebarElements, useSidebarSurface } from "@/components/control-ui/ui/sidebar-provider";

const DRAG_THRESHOLD_PX = 5;
const RESIZE_SHIELD_STAMP = {
  "data-control-ui": "sidebar",
  "data-control-family": "sidebar",
  "data-slot": "resize-shield",
  class: "cui-sidebar",
};
const KEYBOARD_STEP_PX = 10;

function moveInstantly(movingParts: Iterable<Element>, instant: boolean) {
  for (const part of movingParts) part.toggleAttribute("data-instant", instant);
}

export type SidebarResizeRailProps = ComponentProps<"div"> & {
  /** Words the size a screen reader hears while resizing; a collapsed sidebar reports a width of 0. */
  getAriaValueText?: (width: number, collapsed: boolean) => string;
  style?: CSSProperties & SidebarKnobStyle;
};

export function SidebarResizeRail({
  className,
  ref,
  onPointerDown,
  onClick,
  onKeyDown,
  onBlur,
  getAriaValueText = (width, collapsed) => (collapsed ? "collapsed" : `${width} pixels`),
  ...props
}: SidebarResizeRailProps) {
  const { open, setOpen, setWidth, toggleSidebar, minWidth, maxWidth, sidebarId, labels } = useSidebar();
  const { wrapperRef, railRef } = useSidebarElements();
  const { side, collapsible, movingPartsRef } = useSidebarSurface();
  const widthMeasureRef = useRef<HTMLSpanElement>(null);
  const cancelGestureRef = useRef<(() => void) | null>(null);
  const draggedRef = useRef(false);
  const [measuredWidth, setMeasuredWidth] = useState<number>();

  useLayoutEffect(() => {
    const measure = widthMeasureRef.current;
    if (!measure) return;
    const updateMeasuredWidth = () => setMeasuredWidth(Math.round(measure.getBoundingClientRect().width));
    updateMeasuredWidth();
    const observer = new ResizeObserver(updateMeasuredWidth);
    observer.observe(measure);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const movingParts = movingPartsRef.current;
    return () => {
      cancelGestureRef.current?.();
      moveInstantly(movingParts, false);
    };
  }, [movingPartsRef]);

  function clampWidth(nextWidth: number) {
    return Math.round(Math.min(maxWidth, Math.max(minWidth, nextWidth)));
  }

  function anchoredToLeftEdge(element: Element) {
    return (side === "left") === (getComputedStyle(element).direction !== "rtl");
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    onPointerDown?.(event);
    if (event.defaultPrevented || event.button !== 0) return;
    const mountedWrapper = wrapperRef.current;
    const measure = widthMeasureRef.current;
    if (!mountedWrapper || !measure) return;
    const wrapper = mountedWrapper;
    event.preventDefault();
    cancelGestureRef.current?.();
    draggedRef.current = false;
    const handle = event.currentTarget;
    handle.focus({ preventScroll: true, focusVisible: false });
    handle.setPointerCapture(event.pointerId);
    const pointerId = event.pointerId;
    const startX = event.clientX;
    const anchoredLeft = anchoredToLeftEdge(handle);
    const sidebarRoot = handle.closest<HTMLElement>('[data-control-family="sidebar"][data-slot="root"]') ?? wrapper;
    const sidebarBounds = sidebarRoot.getBoundingClientRect();
    const initialWidth = measure.getBoundingClientRect().width;
    const previousWidth = sidebarRoot.style.getPropertyValue("--sidebar-width");
    const shield = document.createElement("div");
    for (const [name, value] of Object.entries(RESIZE_SHIELD_STAMP)) shield.setAttribute(name, value);
    const controller = new AbortController();
    let draftWidth = initialWidth;
    const initiallyCollapsed = !open && collapsible !== "none";
    let collapsedDuringDrag = initiallyCollapsed;
    let letBranchesFollow: (() => void) | undefined;

    function restoreWidth() {
      sidebarRoot.style.setProperty("--sidebar-width", previousWidth);
    }

    function endGesture() {
      controller.abort();
      shield.remove();
      letBranchesFollow?.();
      moveInstantly(movingPartsRef.current, false);
      handle.removeAttribute("data-resizing");
      releaseCapture(handle, pointerId);
      cancelGestureRef.current = null;
    }

    function cancelGesture() {
      endGesture();
      restoreWidth();
      if (collapsedDuringDrag !== initiallyCollapsed) setOpen(open);
    }
    cancelGestureRef.current = cancelGesture;

    function updateCollapse(cursorWidth: number) {
      const shouldCollapse = collapsible !== "none" && cursorWidth < minWidth;
      if (shouldCollapse !== collapsedDuringDrag) {
        collapsedDuringDrag = shouldCollapse;
        setOpen(!shouldCollapse);
      }
      return shouldCollapse;
    }

    function dragging(pointer: PointerEvent) {
      if (draggedRef.current) return true;
      if (Math.abs(pointer.clientX - startX) <= DRAG_THRESHOLD_PX) return false;
      draggedRef.current = true;
      letBranchesFollow = holdOffscreenBranches(wrapper);
      document.body.append(shield);
      moveInstantly(movingPartsRef.current, true);
      handle.setAttribute("data-resizing", "true");
      return true;
    }

    function movePointer(pointer: PointerEvent) {
      if (pointer.pointerId !== pointerId || !dragging(pointer)) return;
      const cursorWidth = anchoredLeft ? pointer.clientX - sidebarBounds.left : sidebarBounds.right - pointer.clientX;
      if (updateCollapse(cursorWidth)) return;
      draftWidth = clampWidth(cursorWidth);
      sidebarRoot.style.setProperty("--sidebar-width", `${draftWidth}px`);
    }

    function finishPointer(pointer: PointerEvent) {
      if (pointer.pointerId !== pointerId) return;
      endGesture();
      restoreWidth();
      if (draggedRef.current && !collapsedDuringDrag) setWidth(draftWidth);
    }

    function cancelPointer(pointer: PointerEvent) {
      if (pointer.pointerId === pointerId) cancelGesture();
    }

    function cancelWithEscape(keyboard: globalThis.KeyboardEvent) {
      if (keyboard.key !== "Escape") return;
      keyboard.preventDefault();
      cancelGesture();
    }

    window.addEventListener("pointermove", movePointer, { signal: controller.signal });
    window.addEventListener("pointerup", finishPointer, { signal: controller.signal });
    window.addEventListener("pointercancel", cancelPointer, { signal: controller.signal });
    handle.addEventListener("lostpointercapture", cancelPointer, { signal: controller.signal });
    window.addEventListener("blur", cancelGesture, { signal: controller.signal });
    window.addEventListener("keydown", cancelWithEscape, { signal: controller.signal });
  }

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    if (collapsible !== "none") toggleSidebar();
  }

  function resizeWithArrow(expand: boolean) {
    if (isCollapsed) {
      if (expand) setOpen(true);
      return;
    }
    if (measuredWidth === undefined) return;
    const delta = expand ? KEYBOARD_STEP_PX : -KEYBOARD_STEP_PX;
    setWidth(clampWidth(measuredWidth + delta));
  }

  function expandToWidth(nextWidth: number) {
    if (collapsible !== "none") setOpen(true);
    setWidth(nextWidth);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    moveInstantly(movingPartsRef.current, true);
    switch (event.key) {
      case "Enter":
      case " ":
        event.preventDefault();
        if (collapsible !== "none") toggleSidebar();
        return;
      case "Home":
      case "End":
        event.preventDefault();
        expandToWidth(event.key === "Home" ? minWidth : maxWidth);
        return;
      case "ArrowLeft":
      case "ArrowRight":
        event.preventDefault();
        resizeWithArrow(event.key === (anchoredToLeftEdge(event.currentTarget) ? "ArrowRight" : "ArrowLeft"));
        return;
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    onBlur?.(event);
    moveInstantly(movingPartsRef.current, false);
  }

  const isCollapsed = !open && collapsible !== "none";
  const currentWidth = isCollapsed ? 0 : measuredWidth;
  return useRender({
    defaultTagName: "div",
    ref: [ref ?? null, railRef],
    props: {
      ...props,
      role: "separator",
      "aria-orientation": "vertical",
      "aria-controls": sidebarId,
      "aria-label": props["aria-label"] ?? labels.resize,
      "aria-valuenow": currentWidth,
      "aria-valuemin": collapsible === "none" ? minWidth : 0,
      "aria-valuemax": maxWidth,
      "aria-valuetext": props["aria-valuetext"] ?? (currentWidth === undefined ? undefined : getAriaValueText(currentWidth, isCollapsed)),
      tabIndex: 0,
      "data-control-ui": "sidebar",
      "data-control-family": "sidebar",
      "data-slot": "rail",
      "data-resizable": "",
      "data-resize-ready": measuredWidth === undefined ? undefined : "",
      onPointerDown: handlePointerDown,
      onClick: handleClick,
      onKeyDown: handleKeyDown,
      onBlur: handleBlur,
      className: cn(
        "cui-sidebar absolute inset-y-0 z-(--z-sticky) hidden cursor-col-resize touch-pan-y group-data-[side=left]:-end-1 group-data-[side=right]:-start-1 group-data-[side=left]:group-data-[collapsible=offcanvas]:-end-2 group-data-[side=right]:group-data-[collapsible=offcanvas]:-start-2 sidebar:block",
        className,
      ),
      children: (
        <>
          <span ref={widthMeasureRef} aria-hidden className="pointer-events-none invisible absolute w-(--sidebar-width)" />
          {props.children}
        </>
      ),
    },
  });
}
