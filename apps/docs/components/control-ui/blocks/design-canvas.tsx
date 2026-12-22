"use client";

import { CircleIcon, FrameIcon, HandIcon, LayersIcon, MousePointer2Icon, SlidersHorizontalIcon, SquareIcon, TypeIcon } from "lucide-react";
import type { ComponentProps, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { useRef, useState } from "react";
import { cn } from "@/components/control-ui/lib/cn";
import { SkinIcon, useSkinIcon } from "@/components/control-ui/skin-provider";
import { Badge } from "@/components/control-ui/ui/badge";
import { Button } from "@/components/control-ui/ui/button";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/control-ui/ui/drawer";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/control-ui/ui/empty";
import {
  InfiniteCanvas,
  InfiniteCanvasContent,
  InfiniteCanvasControls,
  InfiniteCanvasItem,
  type InfiniteCanvasTransform,
} from "@/components/control-ui/ui/infinite-canvas";
import { ResizableFloatingPanel } from "@/components/control-ui/ui/resizable";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@/components/control-ui/ui/toolbar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/control-ui/ui/tooltip";
import { Heading, Text } from "@/components/control-ui/ui/typography";
import {
  createDesignCanvasLayer,
  type DesignCanvasLayer,
  type DesignCanvasLayerKind,
  type DesignCanvasPoint,
  type DesignCanvasTool,
  designCanvasFillColor,
  drawnDesignCanvasBounds,
} from "./design-canvas-data";
import { DesignCanvasInspector, type DesignCanvasInspectorLabels } from "./design-canvas-inspector";

export type { DesignCanvasFill, DesignCanvasLayer, DesignCanvasLayerKind, DesignCanvasTool } from "./design-canvas-data";
export type { DesignCanvasInspectorLabels } from "./design-canvas-inspector";

export type DesignCanvasBlockProps = Omit<ComponentProps<"div">, "children" | "defaultValue" | "onChange"> & {
  layers?: readonly DesignCanvasLayer[];
  defaultLayers?: readonly DesignCanvasLayer[];
  onLayersChange?: (layers: DesignCanvasLayer[]) => void;
  selectedLayerId?: string | null;
  defaultSelectedLayerId?: string | null;
  onSelectedLayerIdChange?: (layerId: string | null) => void;
  defaultTransform?: InfiniteCanvasTransform;
  layout?: "viewport" | "contained";
  layersLabel?: string;
  propertiesLabel?: string;
  openLayersLabel?: string;
  openPropertiesLabel?: string;
  canvasLabel?: string;
  toolbarLabel?: string;
  toolsLabel?: string;
  toolLabels?: Partial<Record<DesignCanvasTool, string>>;
  documentLabel?: string;
  emptyLayersTitle?: string;
  emptyLayersDescription?: string;
  inspectorLabels?: Partial<DesignCanvasInspectorLabels>;
};

const TOOLS: readonly { tool: DesignCanvasTool; label: string; shortcut: string; icon: ReactNode }[] = [
  { tool: "move", label: "Move", shortcut: "V", icon: <SkinIcon name="toolMove" fallback={MousePointer2Icon} /> },
  { tool: "hand", label: "Hand", shortcut: "H", icon: <SkinIcon name="toolHand" fallback={HandIcon} /> },
  { tool: "frame", label: "Frame", shortcut: "F", icon: <SkinIcon name="toolFrame" fallback={FrameIcon} /> },
  { tool: "rectangle", label: "Rectangle", shortcut: "R", icon: <SkinIcon name="toolRectangle" fallback={SquareIcon} /> },
  { tool: "ellipse", label: "Ellipse", shortcut: "O", icon: <SkinIcon name="toolEllipse" fallback={CircleIcon} /> },
  { tool: "text", label: "Text", shortcut: "T", icon: <SkinIcon name="toolText" fallback={TypeIcon} /> },
];

const LAYER_ICONS: Record<DesignCanvasLayerKind, ReactNode> = {
  frame: <SkinIcon name="toolFrame" fallback={FrameIcon} />,
  rectangle: <SkinIcon name="toolRectangle" fallback={SquareIcon} />,
  ellipse: <SkinIcon name="toolEllipse" fallback={CircleIcon} />,
  text: <SkinIcon name="toolText" fallback={TypeIcon} />,
};

const NUDGE_DIRECTIONS: Partial<Record<string, { x: number; y: number }>> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

const DEFAULT_TRANSFORM: InfiniteCanvasTransform = { x: 0, y: 0, scale: 1 };
const CLICK_TOLERANCE_PX = 4;
const DELETE_KEYS = new Set(["Delete", "Backspace"]);
const CANVAS_KEY_SHORTCUTS = `${TOOLS.map((entry) => entry.shortcut).join(" ")} Enter Delete Backspace Escape`;
const LAYER_KEY_SHORTCUTS = "Enter Space ArrowLeft ArrowRight ArrowUp ArrowDown Delete Backspace";

type DesignCanvasDraft = {
  kind: DesignCanvasLayerKind;
  pointerId: number;
  start: DesignCanvasPoint;
  end: DesignCanvasPoint;
  clickTolerance: number;
};

function newLayerId(kind: DesignCanvasLayerKind) {
  return `${kind}-${Math.random().toString(36).slice(2, 8)}`;
}

function toolForShortcut(key: string) {
  return TOOLS.find((entry) => entry.shortcut === key.toUpperCase())?.tool;
}

function layerFromDraft(draft: DesignCanvasDraft, id: string) {
  return createDesignCanvasLayer(draft.kind, drawnDesignCanvasBounds(draft.kind, draft.start, draft.end, draft.clickTolerance), id);
}

export function DesignCanvasBlock({
  layers,
  defaultLayers = [],
  onLayersChange,
  selectedLayerId,
  defaultSelectedLayerId = null,
  onSelectedLayerIdChange,
  defaultTransform = DEFAULT_TRANSFORM,
  layout = "viewport",
  layersLabel = "Layers",
  propertiesLabel = "Properties",
  openLayersLabel = "Show layers",
  openPropertiesLabel = "Show properties",
  canvasLabel = "Design canvas",
  toolbarLabel = "Design tools",
  toolsLabel = "Tools",
  toolLabels,
  documentLabel = "Design",
  emptyLayersTitle = "No layers yet",
  emptyLayersDescription = "Pick a shape tool and draw on the canvas to add one.",
  inspectorLabels,
  className,
  ...props
}: DesignCanvasBlockProps) {
  const LayersGlyph = useSkinIcon("layers", LayersIcon);
  const PropertiesGlyph = useSkinIcon("properties", SlidersHorizontalIcon);
  const [internalLayers, setInternalLayers] = useState<readonly DesignCanvasLayer[]>(defaultLayers);
  const [internalSelectedLayerId, setInternalSelectedLayerId] = useState(defaultSelectedLayerId);
  const transformRef = useRef(defaultTransform);
  const [tool, setTool] = useState<DesignCanvasTool>("move");
  const [draft, setDraft] = useState<DesignCanvasDraft | null>(null);
  const [layersOpen, setLayersOpen] = useState(false);
  const [propertiesOpen, setPropertiesOpen] = useState(false);
  const currentLayers = layers ?? internalLayers;
  const currentSelectedLayerId = selectedLayerId === undefined ? internalSelectedLayerId : selectedLayerId;
  const selectedLayer = currentLayers.find((layer) => layer.id === currentSelectedLayerId);
  const drawingKind = tool === "move" || tool === "hand" ? null : tool;

  function changeLayers(next: DesignCanvasLayer[]) {
    if (layers === undefined) setInternalLayers(next);
    onLayersChange?.(next);
  }

  function selectLayer(layerId: string | null) {
    if (selectedLayerId === undefined) setInternalSelectedLayerId(layerId);
    onSelectedLayerIdChange?.(layerId);
  }

  function replaceLayer(next: DesignCanvasLayer) {
    changeLayers(currentLayers.map((layer) => (layer.id === next.id ? next : layer)));
  }

  function addLayer(layer: DesignCanvasLayer) {
    changeLayers([...currentLayers, layer]);
    selectLayer(layer.id);
    setTool("move");
  }

  function toWorldPoint(local: DesignCanvasPoint) {
    const { x, y, scale } = transformRef.current;
    return { x: (local.x - x) / scale, y: (local.y - y) / scale };
  }

  function worldPointAt(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return toWorldPoint({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
  }

  function addLayerAtViewportCenter(kind: DesignCanvasLayerKind, canvas: HTMLElement) {
    const center = toWorldPoint({ x: canvas.clientWidth / 2, y: canvas.clientHeight / 2 });
    const bounds = drawnDesignCanvasBounds(kind, center, center, CLICK_TOLERANCE_PX / transformRef.current.scale);
    addLayer(createDesignCanvasLayer(kind, bounds, newLayerId(kind)));
  }

  function beginDrawOrDeselect(event: PointerEvent<HTMLElement>) {
    if (event.defaultPrevented || event.target !== event.currentTarget) return;
    if (!drawingKind) {
      selectLayer(null);
      return;
    }
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = worldPointAt(event);
    setDraft({
      kind: drawingKind,
      pointerId: event.pointerId,
      start: point,
      end: point,
      clickTolerance: CLICK_TOLERANCE_PX / transformRef.current.scale,
    });
  }

  function resizeDraft(event: PointerEvent<HTMLElement>) {
    if (draft?.pointerId !== event.pointerId) return;
    setDraft({ ...draft, end: worldPointAt(event) });
  }

  function commitDraft(event: PointerEvent<HTMLElement>) {
    if (draft?.pointerId !== event.pointerId) return;
    setDraft(null);
    addLayer(layerFromDraft({ ...draft, end: worldPointAt(event) }, newLayerId(draft.kind)));
  }

  function cancelDraft(event: PointerEvent<HTMLElement>) {
    if (draft?.pointerId === event.pointerId) setDraft(null);
  }

  function editLayerWithKey(layer: DesignCanvasLayer, event: KeyboardEvent<HTMLElement>) {
    const nudge = NUDGE_DIRECTIONS[event.key];
    if (DELETE_KEYS.has(event.key)) {
      changeLayers(currentLayers.filter((entry) => entry.id !== layer.id));
      if (layer.id === currentSelectedLayerId) selectLayer(null);
    } else if (nudge) {
      const distance = event.shiftKey ? 10 : 1;
      replaceLayer({ ...layer, x: layer.x + nudge.x * distance, y: layer.y + nudge.y * distance });
    } else return false;
    return true;
  }

  function handleLayerKey(layer: DesignCanvasLayer, event: KeyboardEvent<HTMLElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Enter" || event.key === " ") selectLayer(layer.id);
    else if (!editLayerWithKey(layer, event)) return;
    event.preventDefault();
    if (DELETE_KEYS.has(event.key)) {
      event.currentTarget.closest<HTMLElement>('[data-control-family="infinite-canvas"][data-slot="root"]')?.focus();
    }
  }

  function handleShortcut(event: KeyboardEvent<HTMLElement>) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    const shortcutTool = toolForShortcut(event.key);
    if (shortcutTool) setTool(shortcutTool);
    else if (event.key === "Escape") {
      setDraft(null);
      setTool("move");
      selectLayer(null);
    } else if (event.key === "Enter" && drawingKind && event.target === event.currentTarget) {
      addLayerAtViewportCenter(drawingKind, event.currentTarget);
    } else if (!selectedLayer || !editLayerWithKey(selectedLayer, event)) return;
    event.preventDefault();
  }

  const layerList = (
    <DesignCanvasLayerList
      layers={currentLayers}
      selectedLayerId={currentSelectedLayerId}
      emptyTitle={emptyLayersTitle}
      emptyDescription={emptyLayersDescription}
      onSelect={selectLayer}
    />
  );
  const inspector = <DesignCanvasInspector layer={selectedLayer} labels={inspectorLabels} onLayerChange={replaceLayer} />;
  const propertiesTitle = selectedLayer?.name ?? documentLabel;

  return (
    <div
      className={cn(
        "@container/design-canvas relative isolate overflow-hidden bg-background text-foreground",
        layout === "contained" ? "h-full min-h-0" : "h-svh",
        className,
      )}
      {...props}
    >
      <InfiniteCanvas
        aria-label={canvasLabel}
        aria-keyshortcuts={CANVAS_KEY_SHORTCUTS}
        defaultTransform={defaultTransform}
        onTransformChange={(next) => {
          transformRef.current = next;
        }}
        data-tool={tool}
        panOnDrag={tool === "hand" ? "anywhere" : "background"}
        chrome="embedded"
        className={cn("size-full", drawingKind && "cursor-crosshair")}
        onPointerDown={beginDrawOrDeselect}
        onPointerMove={resizeDraft}
        onPointerUp={commitDraft}
        onPointerCancel={cancelDraft}
        onKeyDown={handleShortcut}
      >
        <InfiniteCanvasContent className={cn(tool !== "move" && "pointer-events-none")}>
          {currentLayers.map((layer) => (
            <DesignCanvasLayerNode
              key={layer.id}
              layer={layer}
              selected={layer.id === currentSelectedLayerId}
              onSelect={() => selectLayer(layer.id)}
              onKeyDown={(event) => handleLayerKey(layer, event)}
              onLayerChange={replaceLayer}
            />
          ))}
          {draft ? <DesignCanvasLayerNode layer={layerFromDraft(draft, "draft")} selected /> : null}
        </InfiniteCanvasContent>
        <InfiniteCanvasControls className="start-3 end-auto top-3 bottom-auto w-max @4xl/design-canvas:inset-x-0 @4xl/design-canvas:mx-auto" />
      </InfiniteCanvas>

      <ResizableFloatingPanel side="left" defaultSize={224} minSize={180} maxSize={360} className="hidden @4xl/design-canvas:flex">
        <DesignCanvasPanel label={layersLabel} title={layersLabel}>
          {layerList}
        </DesignCanvasPanel>
      </ResizableFloatingPanel>

      <ResizableFloatingPanel defaultSize={280} minSize={256} maxSize={440} className="hidden @xl/design-canvas:flex">
        <DesignCanvasPanel label={propertiesLabel} title={propertiesTitle}>
          {inspector}
        </DesignCanvasPanel>
      </ResizableFloatingPanel>

      <Drawer side="left" open={layersOpen} onOpenChange={setLayersOpen}>
        <DrawerContent side="left">
          <DesignCanvasPanel label={layersLabel} title={layersLabel} inDrawer>
            {layerList}
          </DesignCanvasPanel>
        </DrawerContent>
      </Drawer>

      <Drawer side="right" open={propertiesOpen} onOpenChange={setPropertiesOpen}>
        <DrawerContent side="right">
          <DesignCanvasPanel label={propertiesLabel} title={propertiesTitle} inDrawer>
            {inspector}
          </DesignCanvasPanel>
        </DrawerContent>
      </Drawer>

      <TooltipProvider>
        <Toolbar
          variant="floating"
          aria-label={toolbarLabel}
          className="absolute start-4 bottom-4 w-max @4xl/design-canvas:inset-x-0 @4xl/design-canvas:mx-auto"
        >
          <ToolbarGroup aria-label={toolsLabel}>
            {TOOLS.map((entry) => {
              const label = toolLabels?.[entry.tool] ?? entry.label;
              return (
                <DesignCanvasToolbarButton
                  key={entry.tool}
                  label={label}
                  hint={`${label} · ${entry.shortcut}`}
                  pressed={tool === entry.tool}
                  onClick={() => setTool(entry.tool)}
                >
                  {entry.icon}
                </DesignCanvasToolbarButton>
              );
            })}
          </ToolbarGroup>
          <ToolbarSeparator className="@4xl/design-canvas:hidden" />
          <ToolbarGroup className="@4xl/design-canvas:hidden">
            <DesignCanvasToolbarButton
              label={openLayersLabel}
              hint={openLayersLabel}
              aria-haspopup="dialog"
              aria-expanded={layersOpen}
              onClick={() => setLayersOpen(true)}
            >
              <LayersGlyph />
            </DesignCanvasToolbarButton>
            <DesignCanvasToolbarButton
              label={openPropertiesLabel}
              hint={openPropertiesLabel}
              aria-haspopup="dialog"
              aria-expanded={propertiesOpen}
              className="@xl/design-canvas:hidden"
              onClick={() => setPropertiesOpen(true)}
            >
              <PropertiesGlyph />
            </DesignCanvasToolbarButton>
          </ToolbarGroup>
        </Toolbar>
      </TooltipProvider>
    </div>
  );
}

type DesignCanvasPanelProps = {
  label: string;
  title: string;
  inDrawer?: boolean;
  children: ReactNode;
};

function DesignCanvasPanel({ label, title, inDrawer = false, children }: DesignCanvasPanelProps) {
  return (
    <aside aria-label={label} className="flex min-h-0 flex-1 flex-col">
      <div className="flex h-11 shrink-0 items-center border-b px-3">
        {inDrawer ? (
          <DrawerTitle className="truncate" title={title}>
            {title}
          </DrawerTitle>
        ) : (
          <Heading level={2} size="caption" weight="medium" className="truncate" title={title}>
            {title}
          </Heading>
        )}
      </div>
      <ScrollArea lockAxis="x" className="min-h-0 flex-1">
        {children}
      </ScrollArea>
    </aside>
  );
}

type DesignCanvasLayerListProps = {
  layers: readonly DesignCanvasLayer[];
  selectedLayerId: string | null;
  emptyTitle: string;
  emptyDescription: string;
  onSelect: (layerId: string) => void;
};

function DesignCanvasLayerList({ layers, selectedLayerId, emptyTitle, emptyDescription, onSelect }: DesignCanvasLayerListProps) {
  if (layers.length === 0) {
    return (
      <Empty className="h-full">
        <EmptyHeader>
          <EmptyTitle>{emptyTitle}</EmptyTitle>
          <EmptyDescription>{emptyDescription}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <ul className="flex flex-col gap-0.5 p-2">
      {layers.toReversed().map((layer) => (
        <li key={layer.id}>
          <Button
            variant="ghost"
            size="sm"
            active={layer.id === selectedLayerId}
            aria-pressed={layer.id === selectedLayerId}
            className="w-full justify-start"
            onClick={() => onSelect(layer.id)}
          >
            {LAYER_ICONS[layer.kind]}
            <span className="truncate" title={layer.name}>
              {layer.name}
            </span>
          </Button>
        </li>
      ))}
    </ul>
  );
}

type DesignCanvasLayerNodeProps = {
  layer: DesignCanvasLayer;
  selected: boolean;
  onSelect?: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
  onLayerChange?: (layer: DesignCanvasLayer) => void;
};

function DesignCanvasLayerNode({ layer, selected, onSelect, onKeyDown, onLayerChange }: DesignCanvasLayerNodeProps) {
  const fillColor = designCanvasFillColor(layer.fill);
  const interactive = onSelect !== undefined;
  return (
    <InfiniteCanvasItem
      x={layer.x}
      y={layer.y}
      aria-label={layer.name}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive ? selected : undefined}
      aria-keyshortcuts={interactive ? LAYER_KEY_SHORTCUTS : undefined}
      data-selected={selected || undefined}
      style={{ width: layer.width, height: layer.height, rotate: `${layer.rotation}deg` }}
      onPointerDown={onSelect}
      onKeyDown={onKeyDown}
      onPositionChange={onLayerChange && ((position) => onLayerChange({ ...layer, x: Math.round(position.x), y: Math.round(position.y) }))}
    >
      {layer.kind === "frame" ? (
        <Text size="caption" tone="muted" className="absolute start-0 bottom-full mb-1 whitespace-nowrap">
          {layer.name}
        </Text>
      ) : null}
      {layer.kind === "text" ? (
        <div className="size-full" style={{ color: fillColor, opacity: layer.opacity / 100 }}>
          <Text as="p" size="heading-2" weight="normal" className="size-full overflow-hidden whitespace-nowrap">
            {layer.text}
          </Text>
        </div>
      ) : (
        <div
          className="size-full"
          style={{
            background: fillColor,
            borderRadius: layer.kind === "ellipse" ? "50%" : layer.cornerRadius,
            opacity: layer.opacity / 100,
          }}
        />
      )}
      {selected ? (
        <>
          <span aria-hidden="true" className="absolute inset-0 outline-2 outline-primary ring-4 ring-background" />
          <Badge size="sm" color="primary" className="absolute inset-x-0 top-full mx-auto mt-1.5">
            {layer.width} × {layer.height}
          </Badge>
        </>
      ) : null}
    </InfiniteCanvasItem>
  );
}

type DesignCanvasToolbarButtonProps = Omit<ComponentProps<typeof ToolbarButton>, "aria-label" | "children"> & {
  label: string;
  hint: string;
  pressed?: boolean;
  children: ReactNode;
};

function DesignCanvasToolbarButton({ label, hint, pressed, children, ...props }: DesignCanvasToolbarButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger render={<ToolbarButton {...props} aria-label={label} iconOnly aria-pressed={pressed} />}>{children}</TooltipTrigger>
      <TooltipContent>{hint}</TooltipContent>
    </Tooltip>
  );
}
