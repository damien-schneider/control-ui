"use client";

import type { ComponentProps, KeyboardEvent, PointerEvent as ReactPointerEvent, WheelEvent } from "react";
import { useLayoutEffect, useRef } from "react";
import { type ChatWorkspaceSide, useChatWorkspace, useChatWorkspaceElements } from "@/components/control-ui/chat-workspace-state";
import { cn } from "@/components/control-ui/lib/cn";
import { holdOffscreenBranches } from "@/components/control-ui/lib/offscreen-branches";
import { releaseCapture } from "@/components/control-ui/lib/pointer-capture";

const DRAG_THRESHOLD_PX = 5;
const KEYBOARD_STEP_PX = 16;
const KEYBOARD_LARGE_STEP_PX = 64;
const RESIZE_SHIELD_STAMP = {
  "data-control-ui": "chat-workspace",
  "data-control-family": "chat-workspace",
  "data-slot": "resize-shield",
  class: "cui-chat-workspace",
};

export type ChatWorkspaceResizeHandleProps = Omit<
  ComponentProps<"div">,
  "role" | "aria-orientation" | "aria-valuenow" | "aria-valuemin" | "aria-valuemax" | "aria-controls"
>;

function scrollWhatLiesBeneath(event: WheelEvent<HTMLDivElement>) {
  const beneath = document.elementsFromPoint(event.clientX, event.clientY).find((element) => !event.currentTarget.contains(element));
  beneath?.closest("[data-scroll-area-viewport]")?.scrollBy({ left: event.deltaX, top: event.deltaY });
}

/** +1 when moving right widens the panel. `side` follows the reading direction, as the columns do. */
function widenSign(handle: HTMLElement, side: ChatWorkspaceSide) {
  const rtl = getComputedStyle(handle).direction === "rtl";
  return (side === "right") === rtl ? 1 : -1;
}

export function ChatWorkspaceResizeHandle(props: ChatWorkspaceResizeHandleProps) {
  const { presentation } = useChatWorkspace();
  return presentation === "docked" ? <DockedResizeHandle {...props} /> : null;
}

function DockedResizeHandle({
  className,
  onPointerDown,
  onKeyDown,
  onWheel,
  "aria-label": ariaLabel = "Resize chat panel",
  ...props
}: ChatWorkspaceResizeHandleProps) {
  const { side, panelId, panelWidth, minPanelWidth, maxPanelWidth, setPanelWidth, clampPanelWidth } = useChatWorkspace();
  const { panel } = useChatWorkspaceElements();
  const cancelGestureRef = useRef<(() => void) | null>(null);

  // A layout cleanup runs before React commits the panel's own style, so undocking mid-drag still clears the width restored here.
  useLayoutEffect(() => () => cancelGestureRef.current?.(), []);

  function startGesture(event: ReactPointerEvent<HTMLDivElement>) {
    onPointerDown?.(event);
    if (event.defaultPrevented || event.button !== 0 || !panel) return;
    event.preventDefault();
    cancelGestureRef.current?.();
    const handle = event.currentTarget;
    handle.focus({ preventScroll: true, focusVisible: false });
    handle.setPointerCapture(event.pointerId);
    const pointerId = event.pointerId;
    const startX = event.clientX;
    const startWidth = panel.getBoundingClientRect().width;
    const renderedSize = panel.style.inlineSize;
    const sign = widenSign(handle, side);
    const shield = document.createElement("div");
    for (const [name, value] of Object.entries(RESIZE_SHIELD_STAMP)) shield.setAttribute(name, value);
    const controller = new AbortController();
    let dragged = false;
    let draftWidth = startWidth;
    let letBranchesFollow: (() => void) | undefined;

    function endGesture() {
      controller.abort();
      shield.remove();
      letBranchesFollow?.();
      handle.removeAttribute("data-resizing");
      releaseCapture(handle, pointerId);
      cancelGestureRef.current = null;
    }

    function cancelGesture() {
      endGesture();
      if (dragged && panel) panel.style.inlineSize = renderedSize;
    }
    cancelGestureRef.current = cancelGesture;

    function dragging(pointer: PointerEvent) {
      if (dragged) return true;
      if (Math.abs(pointer.clientX - startX) <= DRAG_THRESHOLD_PX) return false;
      dragged = true;
      letBranchesFollow = holdOffscreenBranches(panel?.parentElement ?? null);
      document.body.append(shield);
      handle.setAttribute("data-resizing", "");
      return true;
    }

    function movePointer(pointer: PointerEvent) {
      if (pointer.pointerId !== pointerId || !dragging(pointer) || !panel) return;
      draftWidth = clampPanelWidth(startWidth + sign * (pointer.clientX - startX));
      panel.style.inlineSize = `${draftWidth}px`;
    }

    function finishPointer(pointer: PointerEvent) {
      if (pointer.pointerId !== pointerId) return;
      endGesture();
      if (dragged) setPanelWidth(draftWidth);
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

  function keyboardWidth(event: KeyboardEvent<HTMLDivElement>) {
    const step = widenSign(event.currentTarget, side) * (event.shiftKey ? KEYBOARD_LARGE_STEP_PX : KEYBOARD_STEP_PX);
    // The room beside the main content can hold the panel below its requested width; stepping from there moves it at once.
    const shownWidth = clampPanelWidth(panelWidth);
    if (event.key === "ArrowLeft") return shownWidth - step;
    if (event.key === "ArrowRight") return shownWidth + step;
    if (event.key === "Home") return minPanelWidth;
    if (event.key === "End") return maxPanelWidth;
    return undefined;
  }

  function resizeWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const next = keyboardWidth(event);
    if (next === undefined) return;
    event.preventDefault();
    setPanelWidth(clampPanelWidth(next));
  }

  return (
    // biome-ignore lint/a11y/useSemanticElements: focusable window splitter needs pointer and key handlers an <hr> cannot carry
    <div
      {...props}
      role="separator"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-orientation="vertical"
      aria-controls={panelId}
      aria-valuenow={panelWidth}
      aria-valuemin={minPanelWidth}
      aria-valuemax={maxPanelWidth}
      data-control-ui="chat-workspace"
      data-control-family="chat-workspace"
      data-slot="resize-handle"
      className={cn("cui-chat-workspace absolute inset-y-0 touch-none select-none", className)}
      onPointerDown={startGesture}
      onKeyDown={resizeWithKeyboard}
      onWheel={(event) => {
        onWheel?.(event);
        if (!event.defaultPrevented) scrollWhatLiesBeneath(event);
      }}
    />
  );
}
