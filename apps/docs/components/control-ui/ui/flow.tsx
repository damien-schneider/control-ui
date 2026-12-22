"use client";

import {
  Background,
  type BackgroundProps,
  BackgroundVariant,
  BaseEdge,
  type BaseEdgeProps,
  type Edge,
  EdgeLabelRenderer,
  type FitViewOptions,
  Handle,
  type Node,
  Panel,
  ReactFlow,
  type ReactFlowProps,
  useOptionsStore,
  useReactFlow,
  useViewportStore,
} from "@xyflow/react";
import { MaximizeIcon, MinusIcon, PlusIcon } from "lucide-react";
import type { ComponentProps, CSSProperties } from "react";
import type { FlowKnobStyle } from "@/components/control-ui/knob-contracts/flow-knobs";
import { CANVAS_GRID_DOT_RADIUS, CANVAS_GRID_GAP } from "@/components/control-ui/lib/canvas-grid";
import { cn } from "@/components/control-ui/lib/cn";
import { prefersReducedMotion, readDurationMs } from "@/components/control-ui/lib/motion";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";

export type FlowProps<NodeType extends Node = Node, EdgeType extends Edge = Edge> = Omit<
  ReactFlowProps<NodeType, EdgeType>,
  "forceColorMode" | "style"
> & { style?: CSSProperties & FlowKnobStyle };

export type FlowBackgroundProps = Pick<BackgroundProps, "id" | "className" | "gap" | "size" | "offset">;

export type FlowPanelProps = Omit<ComponentProps<typeof Panel>, "style"> & { style?: CSSProperties & FlowKnobStyle };

export type FlowControlsProps = Omit<FlowPanelProps, "children"> & {
  fitViewOptions?: FitViewOptions;
  zoomOutLabel?: string;
  zoomInLabel?: string;
  fitViewLabel?: string;
};

export type FlowNodeProps = Omit<ComponentProps<"div">, "style"> & {
  selected?: boolean;
  style?: CSSProperties & FlowKnobStyle;
};

export type FlowNodePartProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & FlowKnobStyle };

export type FlowHandleProps = Omit<ComponentProps<typeof Handle>, "style"> & { style?: CSSProperties & FlowKnobStyle };

export type FlowEdgeProps = Omit<BaseEdgeProps, "style"> & { dashed?: boolean; style?: CSSProperties & FlowKnobStyle };

export type FlowEdgeLabelProps = Omit<ComponentProps<"div">, "style"> & {
  x: number;
  y: number;
  style?: CSSProperties & FlowKnobStyle;
};

export type FlowEdgeLabelChipProps = Omit<ComponentProps<"span">, "style"> & { style?: CSSProperties & FlowKnobStyle };

function viewportTransitionMs(element: Element) {
  return prefersReducedMotion(element) ? 0 : readDurationMs(element, "--duration-base");
}

export function Flow<NodeType extends Node = Node, EdgeType extends Edge = Edge>({ className, ...props }: FlowProps<NodeType, EdgeType>) {
  return (
    <ReactFlow<NodeType, EdgeType>
      defaultMarkerColor={null}
      {...props}
      data-control-ui="flow"
      data-control-family="flow"
      data-slot="root"
      className={cn("cui-flow", className)}
    />
  );
}

export function FlowBackground({ gap = CANVAS_GRID_GAP, size = CANVAS_GRID_DOT_RADIUS * 2, ...props }: FlowBackgroundProps) {
  return <Background {...props} variant={BackgroundVariant.Dots} gap={gap} size={size} />;
}

export function FlowPanel({ className, ...props }: FlowPanelProps) {
  return <Panel {...props} data-control-ui="flow" data-control-family="flow" data-slot="panel" className={cn("cui-flow", className)} />;
}

export function FlowControls({
  position = "bottom-left",
  fitViewOptions,
  zoomOutLabel = "Zoom out",
  zoomInLabel = "Zoom in",
  fitViewLabel = "Fit view",
  className,
  ...props
}: FlowControlsProps) {
  const MinusGlyph = useSkinIcon("minus", MinusIcon);
  const PlusGlyph = useSkinIcon("plus", PlusIcon);
  const MaximizeGlyph = useSkinIcon("maximize", MaximizeIcon);
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const minZoom = useOptionsStore((state) => state.minZoom);
  const maxZoom = useOptionsStore((state) => state.maxZoom);
  const atMinZoom = useViewportStore((state) => state.transform[2] <= minZoom);
  const atMaxZoom = useViewportStore((state) => state.transform[2] >= maxZoom);
  return (
    <Panel
      role="group"
      aria-label="Flow view"
      {...props}
      position={position}
      data-control-ui="flow"
      data-control-family="flow"
      data-slot="controls"
      className={cn("cui-flow flex items-center", className)}
    >
      <Button
        type="button"
        size="sm"
        variant="ghost"
        iconOnly
        disabled={atMinZoom}
        focusableWhenDisabled
        aria-label={zoomOutLabel}
        onClick={(event) => zoomOut({ duration: viewportTransitionMs(event.currentTarget) })}
      >
        <MinusGlyph />
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        iconOnly
        disabled={atMaxZoom}
        focusableWhenDisabled
        aria-label={zoomInLabel}
        onClick={(event) => zoomIn({ duration: viewportTransitionMs(event.currentTarget) })}
      >
        <PlusGlyph />
      </Button>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        iconOnly
        aria-label={fitViewLabel}
        onClick={(event) => fitView({ ...fitViewOptions, duration: viewportTransitionMs(event.currentTarget) })}
      >
        <MaximizeGlyph />
      </Button>
    </Panel>
  );
}

export function FlowNode({ selected, className, ...props }: FlowNodeProps) {
  return (
    <div
      {...props}
      data-control-ui="flow"
      data-control-family="flow"
      data-slot="node"
      data-selected={selected || undefined}
      className={cn("cui-flow flex flex-col", className)}
    />
  );
}

export function FlowNodeHeader({ className, ...props }: FlowNodePartProps) {
  return (
    <div
      {...props}
      data-control-ui="flow"
      data-control-family="flow"
      data-slot="node-header"
      className={cn("cui-flow flex items-center", className)}
    />
  );
}

export function FlowNodeBody({ className, ...props }: FlowNodePartProps) {
  return (
    <div
      {...props}
      data-control-ui="flow"
      data-control-family="flow"
      data-slot="node-body"
      className={cn("cui-flow flex flex-col", className)}
    />
  );
}

export function FlowHandle({ className, ...props }: FlowHandleProps) {
  return <Handle {...props} data-control-ui="flow" data-control-family="flow" data-slot="handle" className={cn("cui-flow", className)} />;
}

export function FlowEdge({ dashed, className, ...props }: FlowEdgeProps) {
  return (
    <BaseEdge
      {...props}
      data-control-ui="flow"
      data-control-family="flow"
      data-slot="edge"
      data-dashed={dashed || undefined}
      className={cn("cui-flow", className)}
    />
  );
}

export function FlowEdgeLabel({ x, y, className, style, ...props }: FlowEdgeLabelProps) {
  return (
    <EdgeLabelRenderer>
      <div
        {...props}
        data-control-ui="flow"
        data-control-family="flow"
        data-slot="edge-label"
        className={cn("cui-flow nodrag nopan pointer-events-auto absolute flex items-center", className)}
        style={{ ...style, transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
      />
    </EdgeLabelRenderer>
  );
}

export function FlowEdgeLabelChip({ className, ...props }: FlowEdgeLabelChipProps) {
  return (
    <span
      {...props}
      data-control-ui="flow"
      data-control-family="flow"
      data-slot="edge-label-chip"
      className={cn("cui-flow max-w-40 truncate", className)}
    />
  );
}
