"use client";

import { type ComponentProps, useEffect, useEffectEvent, useRef, useState } from "react";
import { cn } from "@/components/control-ui/lib/cn";
import { Popover, PopoverContent } from "@/components/control-ui/ui/popover";
import { Toolbar, ToolbarSeparator } from "@/components/control-ui/ui/toolbar";
import { TooltipProvider } from "@/components/control-ui/ui/tooltip";
import { useMarkdownEditor, useMarkdownEditorSnapshot } from "./context";
import type { MarkdownEditorEngine } from "./engine";
import { MarkdownEditorFormatButton, MarkdownEditorHeading, MarkdownEditorLink, useMarkdownEditorFormatActions } from "./toolbar";

const sameRect = (a: DOMRect | null, b: DOMRect | null) =>
  a === b || (a !== null && b !== null && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height);

function usePointerSelecting(engine: MarkdownEditorEngine | null) {
  const [selecting, setSelecting] = useState(false);
  useEffect(() => {
    if (!engine) return;
    const owner = engine.element.ownerDocument;
    const press = (event: PointerEvent) => {
      if (event.button === 0) setSelecting(true);
    };
    const release = () => setSelecting(false);
    engine.element.addEventListener("pointerdown", press);
    owner.addEventListener("pointerup", release, true);
    owner.addEventListener("pointercancel", release, true);
    return () => {
      engine.element.removeEventListener("pointerdown", press);
      owner.removeEventListener("pointerup", release, true);
      owner.removeEventListener("pointercancel", release, true);
    };
  }, [engine]);
  return selecting;
}

/** Follows the selection and stays out of the tab order; Alt+F10 moves focus into it and Escape returns to the text. */
export function MarkdownEditorBubbleMenu({ className, children, ...props }: ComponentProps<"div">) {
  const { engine, editable, labels } = useMarkdownEditor();
  const { formattable, focused } = useMarkdownEditorSnapshot();
  const { marks } = useMarkdownEditorFormatActions();
  const [focusWithin, setFocusWithin] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [selectionRect, setSelectionRect] = useState<DOMRect | null>(null);
  const firstButton = useRef<HTMLButtonElement>(null);
  const pointerSelecting = usePointerSelecting(engine);
  if (dismissed && !formattable) setDismissed(false);
  const visible = editable && formattable && (focused || focusWithin) && !dismissed && !pointerSelecting;

  useEffect(() => {
    if (!engine || !visible) return;
    const measure = () => {
      const next = engine.selectionRect();
      setSelectionRect((current) => (sameRect(current, next) ? current : next));
    };
    measure();
    const owner = engine.element.ownerDocument;
    owner.addEventListener("scroll", measure, { capture: true, passive: true });
    owner.defaultView?.addEventListener("resize", measure);
    const unsubscribe = engine.subscribe(measure);
    return () => {
      unsubscribe();
      owner.removeEventListener("scroll", measure, true);
      owner.defaultView?.removeEventListener("resize", measure);
    };
  }, [engine, visible]);

  const enter = useEffectEvent((event: KeyboardEvent) => {
    if (!visible || event.key !== "F10" || !event.altKey) return;
    event.preventDefault();
    firstButton.current?.focus();
  });
  useEffect(() => {
    const element = engine?.element;
    element?.addEventListener("keydown", enter);
    return () => element?.removeEventListener("keydown", enter);
  }, [engine]);

  if (!engine || !editable) return null;
  const rect = selectionRect;
  return (
    <Popover
      open={visible && rect !== null}
      onOpenChange={(open, details) => {
        if (open || details.reason !== "escape-key") return;
        setDismissed(true);
        if (focusWithin) engine.focus();
      }}
    >
      <PopoverContent
        anchor={rect ? { getBoundingClientRect: () => rect } : undefined}
        side="top"
        sideOffset={8}
        collisionPadding={8}
        padding="none"
        initialFocus={false}
        finalFocus={false}
        className="w-max"
        onFocus={() => setFocusWithin(true)}
        onBlur={(event) => {
          if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) setFocusWithin(false);
        }}
      >
        <div
          data-control-ui="markdown-editor"
          data-control-family="markdown-editor"
          data-slot="bubble-menu"
          className={cn("cui-markdown-editor", className)}
          {...props}
        >
          <TooltipProvider>
            <Toolbar aria-label={labels.selectionToolbar} aria-keyshortcuts="Alt+F10" chrome="embedded">
              <MarkdownEditorHeading ref={firstButton} />
              <ToolbarSeparator />
              {marks.map((action) => (
                <MarkdownEditorFormatButton key={action.icon} action={action} />
              ))}
              <MarkdownEditorLink />
              {children}
            </Toolbar>
          </TooltipProvider>
        </div>
      </PopoverContent>
    </Popover>
  );
}
