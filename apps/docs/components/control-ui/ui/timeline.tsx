"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, CSSProperties } from "react";
import type { RenderProp } from "@/components/control-ui/control-props";
import type { TimelineKnobStyle } from "@/components/control-ui/knob-contracts/timeline-knobs";
import { cn } from "@/components/control-ui/lib/cn";

export type TimelineState = "neutral" | "pending" | "running" | "waiting" | "success" | "error";

export type TimelineProps = ComponentProps<"ol"> & { style?: CSSProperties & TimelineKnobStyle };

export type TimelineItemProps = ComponentProps<"li"> & {
  state?: TimelineState;
} & { style?: CSSProperties & TimelineKnobStyle };

export type TimelineIndicatorProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & TimelineKnobStyle };

export type TimelineSeparatorProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & TimelineKnobStyle };

export type TimelineContentProps = ComponentProps<"div"> & { style?: CSSProperties & TimelineKnobStyle };

export type TimelineTitleProps = Omit<ComponentProps<"div">, "style"> & {
  render?: RenderProp<ComponentProps<"div">>;
  style?: CSSProperties & TimelineKnobStyle;
};

export type TimelineDescriptionProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & TimelineKnobStyle };

export type TimelineMetaProps = ComponentProps<"div"> & { style?: CSSProperties & TimelineKnobStyle };

export function Timeline({ className, ...props }: TimelineProps) {
  return (
    <ol
      data-control-ui="timeline"
      data-control-family="timeline"
      data-slot="root"
      {...props}
      className={cn("cui-timeline grid min-w-0 grid-cols-1", className)}
    />
  );
}

export function TimelineItem({ state = "neutral", className, ...props }: TimelineItemProps) {
  return (
    <li
      data-control-ui="timeline"
      data-control-family="timeline"
      data-slot="item"
      data-state={state}
      aria-current={state === "running" || state === "waiting" ? "step" : undefined}
      {...props}
      className={cn("cui-timeline group/timeline-item relative grid min-w-0", className)}
    />
  );
}

export function TimelineIndicator({ className, ...props }: TimelineIndicatorProps) {
  return (
    <span
      role={props["aria-label"] ? "img" : undefined}
      aria-hidden={props["aria-label"] ? undefined : true}
      data-control-ui="timeline"
      data-control-family="timeline"
      data-slot="indicator"
      {...props}
      className={cn("cui-timeline relative z-1 col-start-1 row-start-1 flex shrink-0 items-center justify-center", className)}
    />
  );
}

export function TimelineSeparator({ className, ...props }: TimelineSeparatorProps) {
  return (
    <span
      aria-hidden="true"
      data-control-ui="timeline"
      data-control-family="timeline"
      data-slot="separator"
      {...props}
      className={cn("cui-timeline absolute bottom-0 col-start-1", className)}
    />
  );
}

export function TimelineContent({ className, ...props }: TimelineContentProps) {
  return (
    <div
      data-control-ui="timeline"
      data-control-family="timeline"
      data-slot="content"
      {...props}
      className={cn("cui-timeline col-start-2 row-start-1 grid min-w-0 grid-cols-1", className)}
    />
  );
}

export function TimelineTitle({ render, className, ...props }: TimelineTitleProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      ...props,
      "data-control-ui": "timeline",
      "data-control-family": "timeline",
      "data-slot": "title",
      className: cn("cui-timeline min-w-0", className),
    },
  });
}

export function TimelineDescription({ className, ...props }: TimelineDescriptionProps) {
  return (
    <div
      data-control-ui="timeline"
      data-control-family="timeline"
      data-slot="description"
      {...props}
      className={cn("cui-timeline min-w-0 wrap-anywhere", className)}
    />
  );
}

export function TimelineMeta({ className, ...props }: TimelineMetaProps) {
  return (
    <div
      data-control-ui="timeline"
      data-control-family="timeline"
      data-slot="meta"
      {...props}
      className={cn("cui-timeline flex min-w-0 flex-wrap items-center", className)}
    />
  );
}
