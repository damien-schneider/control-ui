export type DockablePanelBounds = { width: number; height: number };
export type DockablePanelSize = { width: number; height: number };
export type DockablePanelPosition = { x: number; y: number };

/** Where `left: 0; top: 0` lands on screen for an absolute child: inside the container's borders, moved by its scroll. */
export function dockablePanelOrigin(container: HTMLElement): DockablePanelPosition {
  const bounds = container.getBoundingClientRect();
  return {
    x: bounds.left + container.clientLeft - container.scrollLeft,
    y: bounds.top + container.clientTop - container.scrollTop,
  };
}

export function clampDockablePanelPosition(
  position: DockablePanelPosition,
  bounds: DockablePanelBounds,
  panel: DockablePanelSize,
  inset = 12,
): DockablePanelPosition {
  const maxX = Math.max(inset, bounds.width - panel.width - inset);
  const maxY = Math.max(inset, bounds.height - panel.height - inset);

  return {
    x: Math.min(Math.max(position.x, inset), maxX),
    y: Math.min(Math.max(position.y, inset), maxY),
  };
}

export function dockablePanelSideAt(pointerX: number, width: number): "left" | "right" {
  return pointerX < width / 2 ? "left" : "right";
}

export function oppositeDockablePanelSide(placement: "left" | "right"): "left" | "right" {
  return placement === "left" ? "right" : "left";
}

export function dockablePanelSideForKey(key: string, placement: "left" | "right"): "left" | "right" | null {
  if (key === "ArrowLeft") return "left";
  if (key === "ArrowRight") return "right";
  if (key === "Enter" || key === " ") return oppositeDockablePanelSide(placement);
  return null;
}
