"use client";

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { type ComponentProps, type CSSProperties, type Ref, type RefObject, useEffect, useRef } from "react";
import type { ScrollAreaKnobStyle } from "@/components/control-ui/knob-contracts/scroll-area-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { useSkin } from "@/components/control-ui/skin-provider";
import { ProgressiveBlur, type ProgressiveBlurProps } from "@/components/control-ui/ui/progressive-blur";

export const scrollAreaScrollbarVisibilities = ["scroll", "hover", "always"] as const;

export type ScrollAreaScrollbarVisibility = (typeof scrollAreaScrollbarVisibilities)[number];

export const scrollAreaScrollbarGutters = ["auto", "stable"] as const;

export type ScrollAreaScrollbarGutter = (typeof scrollAreaScrollbarGutters)[number];

export type ScrollAreaLockAxis = "x" | "y" | "both";

type ScrollbarOrientation = "vertical" | "horizontal";

type ScrollbarEdge = "start" | "end";

const scrollbarButtonStepPx = 40;
const scrollbarButtonRepeatDelayMs = 400;
const scrollbarButtonRepeatIntervalMs = 50;

export type ScrollAreaViewportProps = Omit<ComponentProps<"div">, "children" | "className" | "ref"> & {
  "data-control-ui"?: string;
  "data-control-family"?: string;
  "data-slot"?: string;
  render?: ComponentProps<typeof ScrollAreaPrimitive.Viewport>["render"];
};

export type ScrollAreaProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & ScrollAreaKnobStyle } & {
  viewportClassName?: string;
  contentClassName?: string;
  viewportProps?: ScrollAreaViewportProps;
  viewportRef?: Ref<HTMLDivElement>;
  maxHeight?: string;
  /** Fades the edges that hide content, over `--scroll-fade-size`. An axis fades only the edges that axis scrolls to. */
  mask?: boolean | "x" | "y";
  blur?: boolean;
  blurProps?: Pick<ProgressiveBlurProps, "style">;
  lockAxis?: ScrollAreaLockAxis;
  scrollbarVisibility?: ScrollAreaScrollbarVisibility;
  scrollbarGutter?: ScrollAreaScrollbarGutter;
  scrollbarButtons?: boolean;
  /** Turned off, the content lies in the layout around it and scrolls with that, as if the area were not there. It stays mounted either way. */
  scrolls?: boolean;
};

/** Without a box, or an attribute to style one by, a wrapper leaves its content to the layout around it. */
const boxless = { "data-control-ui": undefined, "data-control-family": undefined, "data-slot": undefined, className: "contents" };

const boxlessViewport = { ...boxless, "data-scroll-area-viewport": undefined, tabIndex: undefined, style: { overflow: "visible" } };

function scrollViewportByStep(viewport: HTMLDivElement | null, orientation: ScrollbarOrientation, edge: ScrollbarEdge) {
  if (!viewport) return;
  const towardEnd = edge === "end" ? 1 : -1;
  if (orientation === "vertical") {
    viewport.scrollBy({ top: towardEnd * scrollbarButtonStepPx, behavior: "instant" });
    return;
  }
  const inlineSign = getComputedStyle(viewport).direction === "rtl" ? -1 : 1;
  viewport.scrollBy({ left: towardEnd * inlineSign * scrollbarButtonStepPx, behavior: "instant" });
}

function ScrollbarButton({
  viewportRef,
  orientation,
  edge,
}: {
  viewportRef: RefObject<HTMLDivElement | null>;
  orientation: ScrollbarOrientation;
  edge: ScrollbarEdge;
}) {
  const repeatTimer = useRef<number | undefined>(undefined);
  const stopRepeat = () => window.clearTimeout(repeatTimer.current);

  useEffect(() => () => window.clearTimeout(repeatTimer.current), []);

  return (
    <div
      data-control-ui="scroll-area"
      data-control-family="scroll-area"
      className="cui-scroll-area"
      data-slot="scrollbar-button"
      data-orientation={orientation}
      data-edge={edge}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.stopPropagation();
        const button = event.currentTarget;
        button.setPointerCapture(event.pointerId);
        const step = (nextDelayMs: number) => {
          scrollViewportByStep(viewportRef.current, orientation, edge);
          repeatTimer.current = window.setTimeout(() => step(scrollbarButtonRepeatIntervalMs), nextDelayMs);
        };
        stopRepeat();
        step(scrollbarButtonRepeatDelayMs);
      }}
      onPointerUp={stopRepeat}
      onPointerCancel={stopRepeat}
      onLostPointerCapture={stopRepeat}
    >
      <svg viewBox="0 0 8 8" aria-hidden="true">
        <path d="M1 5.5 4 2.5 7 5.5" />
      </svg>
    </div>
  );
}

const inFlowGutterStyle: CSSProperties = {
  position: "relative",
  top: "auto",
  bottom: "auto",
  insetInlineStart: "auto",
  insetInlineEnd: "auto",
};

type ScrollbarProps = {
  viewportRef: RefObject<HTMLDivElement | null>;
  orientation: ScrollbarOrientation;
  visibility: ScrollAreaProps["scrollbarVisibility"];
  gutter: ScrollAreaScrollbarGutter;
  buttons: boolean;
};

function Scrollbar({ viewportRef, orientation, visibility, gutter, buttons }: ScrollbarProps) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      orientation={orientation}
      keepMounted={gutter === "stable"}
      data-control-ui="scroll-area"
      data-control-family="scroll-area"
      data-slot="scrollbar"
      data-visibility={visibility}
      data-buttons={buttons || undefined}
      className="cui-scroll-area touch-none select-none"
      style={gutter === "stable" ? inFlowGutterStyle : undefined}
    >
      {buttons && <ScrollbarButton viewportRef={viewportRef} orientation={orientation} edge="start" />}
      <ScrollAreaPrimitive.Thumb
        data-control-ui="scroll-area"
        data-control-family="scroll-area"
        data-slot="thumb"
        className={cn("cui-scroll-area flex-1", orientation === "vertical" ? "w-full" : "h-full")}
      />
      {buttons && <ScrollbarButton viewportRef={viewportRef} orientation={orientation} edge="end" />}
    </ScrollAreaPrimitive.Scrollbar>
  );
}

function Scrollbars({ lockX, lockY, ...props }: Omit<ScrollbarProps, "orientation"> & { lockX: boolean; lockY: boolean }) {
  return (
    <>
      {!lockY && <Scrollbar {...props} orientation="vertical" />}
      {!lockX && <Scrollbar {...props} orientation="horizontal" />}
      {!lockX && !lockY && (
        <ScrollAreaPrimitive.Corner
          data-control-ui="scroll-area"
          data-control-family="scroll-area"
          className="cui-scroll-area"
          data-slot="corner"
          style={props.gutter === "stable" ? inFlowGutterStyle : undefined}
        />
      )}
    </>
  );
}

function viewportStyle(
  baseStyle: CSSProperties | undefined,
  maxHeight: ScrollAreaProps["maxHeight"],
  lockX: boolean,
  lockY: boolean,
): CSSProperties | undefined {
  if (!maxHeight && !lockX && !lockY) return baseStyle;
  return {
    ...baseStyle,
    ...(maxHeight ? { maxHeight } : {}),
    ...(lockX ? { overflowX: "hidden" } : {}),
    ...(lockY ? { overflowY: "hidden" } : {}),
  };
}

function regionProps(ariaLabel: string | undefined, ariaLabelledby: string | undefined) {
  if (!ariaLabel && !ariaLabelledby) return {};
  return { role: "region", "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby };
}

function EdgeBlurs({ blurProps, lockX, lockY }: { blurProps: ScrollAreaProps["blurProps"]; lockX: boolean; lockY: boolean }) {
  return (
    <>
      {!lockY && <ProgressiveBlur {...blurProps} side="top" visible={false} />}
      {!lockY && <ProgressiveBlur {...blurProps} side="bottom" visible={false} />}
      {!lockX && <ProgressiveBlur {...blurProps} side="inline-start" visible={false} />}
      {!lockX && <ProgressiveBlur {...blurProps} side="inline-end" visible={false} />}
    </>
  );
}

export function ScrollArea({
  className,
  viewportClassName,
  contentClassName,
  viewportProps,
  viewportRef,
  maxHeight,
  mask = true,
  blur,
  blurProps,
  lockAxis,
  scrollbarVisibility,
  scrollbarGutter,
  scrollbarButtons,
  scrolls = true,
  children,
  style,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: ScrollAreaProps) {
  const skin = useSkin();
  const resolvedBlur = blur ?? skin.scrollAreaBlur ?? false;
  const resolvedVisibility = scrollbarVisibility ?? skin.scrollAreaScrollbarVisibility ?? "hover";
  const resolvedGutter = scrollbarGutter ?? skin.scrollAreaScrollbarGutter ?? "auto";
  const resolvedButtons = scrollbarButtons ?? skin.scrollAreaScrollbarButtons ?? false;
  const lockX = lockAxis === "x" || lockAxis === "both";
  const lockY = lockAxis === "y" || lockAxis === "both";
  const { style: viewportPropsStyle, ...resolvedViewportProps } = viewportProps ?? {};
  const mergedViewportStyle = viewportStyle(viewportPropsStyle, maxHeight, lockX, lockY);
  const viewportElementRef = useRef<HTMLDivElement | null>(null);
  const mergedViewportRef = useMergedRefs(viewportElementRef, scrolls ? viewportRef : undefined);

  return (
    <ScrollAreaPrimitive.Root
      {...props}
      data-control-ui="scroll-area"
      data-control-family="scroll-area"
      data-slot="root"
      data-mask={mask || undefined}
      data-blur={resolvedBlur || undefined}
      data-lock-axis={lockAxis}
      data-scrollbar-gutter={resolvedGutter}
      className={cn("cui-scroll-area relative", className)}
      style={style}
      {...(scrolls ? undefined : boxless)}
    >
      <ScrollAreaPrimitive.Viewport
        data-control-ui="scroll-area"
        data-control-family="scroll-area"
        data-slot="viewport"
        {...resolvedViewportProps}
        {...regionProps(ariaLabel, ariaLabelledby)}
        data-scroll-area-viewport=""
        ref={mergedViewportRef}
        className={cn("cui-scroll-area", viewportClassName)}
        style={mergedViewportStyle}
        {...(scrolls ? undefined : boxlessViewport)}
      >
        <ScrollAreaPrimitive.Content
          data-control-ui="scroll-area"
          data-control-family="scroll-area"
          data-slot="content"
          className={cn("cui-scroll-area", contentClassName)}
          style={{ minWidth: 0 }}
          {...(scrolls ? undefined : boxless)}
        >
          {children}
        </ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      {scrolls && (
        <>
          {resolvedBlur && <EdgeBlurs blurProps={blurProps} lockX={lockX} lockY={lockY} />}
          <Scrollbars
            viewportRef={viewportElementRef}
            lockX={lockX}
            lockY={lockY}
            visibility={resolvedVisibility}
            gutter={resolvedGutter}
            buttons={resolvedButtons}
          />
        </>
      )}
    </ScrollAreaPrimitive.Root>
  );
}
