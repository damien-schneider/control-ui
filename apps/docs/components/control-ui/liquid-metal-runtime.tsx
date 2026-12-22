"use client";

import {
  createInstance,
  destroyInstance,
  getSharedPreset,
  isMetalFxSupported,
  type MaskFn,
  type MetalFxInstance,
  type MetalFxPreset,
  PRESETS,
  type PresetMode,
  setSharedPreset,
  setSharedPresetMode,
  updateInstance,
} from "metal-fx";
import { useEffect } from "react";
import { prefersReducedMotion } from "@/components/control-ui/lib/motion";

const skinId = "liquid-metal";
const controlSelector = '[data-control-ui][data-control="true"]:not([data-variant="link"])';
const canvasNode = "liquid-metal-canvas";
const innerNode = "liquid-metal-inner";
const chromeSelector = '[data-extension-node="liquid-metal-canvas"], [data-extension-node="liquid-metal-inner"]';
const defaultPreset: MetalFxPreset = "chromatic";
const roundCurve = 1;
/** Curves this far out are square corners, or notches below 0, to well under a pixel. */
const sharpestCurve = 16;
const cornerSteps = 12;

type CornerRadii = readonly [topLeft: number, topRight: number, bottomRight: number, bottomLeft: number];

type LiquidMetalGeometry = {
  cssWidth: number;
  cssHeight: number;
  cornerRadii: CornerRadii;
  cornerCurve: number;
  kind: "circle" | "pill";
  ringCssPx: number;
  shaderScale: number;
};

type LiquidMetalMaskState = {
  cache?: {
    key: string;
    outline: Path2D;
  };
  geometry: LiquidMetalGeometry;
};

type LiquidMetalAttachment = {
  canvas: HTMLCanvasElement;
  inner: HTMLSpanElement;
  instance: MetalFxInstance;
  maskState: LiquidMetalMaskState;
  resizeObserver: ResizeObserver;
  intersectionObserver?: IntersectionObserver;
  previousStyle: {
    cornerShape: string;
    isolation: string;
    overflow: string;
    position: string;
  };
};

let drawsOffscreen: boolean | undefined;

function supportsOffscreenWebGl2() {
  if (typeof OffscreenCanvas === "undefined") return false;
  const context = new OffscreenCanvas(1, 1).getContext("webgl2");
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

/**
 * metal-fx picks an OffscreenCanvas wherever one exists. WebKit on Linux and Safari before 17 have WebGL2 only on a
 * page canvas, so there it starts without seeing the other kind.
 */
function onAvailableCanvas(start: () => void) {
  drawsOffscreen ??= supportsOffscreenWebGl2();
  const offscreenCanvas = Object.getOwnPropertyDescriptor(globalThis, "OffscreenCanvas");
  if (drawsOffscreen || !offscreenCanvas) {
    start();
    return;
  }
  Object.defineProperty(globalThis, "OffscreenCanvas", { configurable: true, value: undefined });
  try {
    start();
  } finally {
    Object.defineProperty(globalThis, "OffscreenCanvas", offscreenCanvas);
  }
}

/**
 * metal-fx asks for medium precision, which most phones run in 16 bits: its noise overflows there, and the metal turns
 * flat, dark, and still.
 */
function inHighPrecision(start: () => void) {
  const { prototype } = WebGL2RenderingContext;
  const { shaderSource } = prototype;
  prototype.shaderSource = function pinHighPrecision(firstShader, firstSource) {
    // The context keeps its own method: after a loss, metal-fx builds the shaders again.
    this.shaderSource = (shader, source) =>
      shaderSource.call(this, shader, source.replace("precision mediump float", "precision highp float"));
    this.shaderSource(firstShader, firstSource);
  };
  try {
    start();
  } finally {
    prototype.shaderSource = shaderSource;
  }
}

function setSharedMode(mode: PresetMode | null) {
  const setMode = () => setSharedPresetMode(mode);
  const isRendererRunning = getSharedPreset() !== null;
  if (isRendererRunning) setMode();
  else onAvailableCanvas(() => inHighPrecision(setMode));
}

// Without WebGL2 the shared renderer throws on first use: controls keep the recipe look instead.
function activeSkin() {
  return document.documentElement.dataset.skin === skinId && isMetalFxSupported();
}

function wearsLiquidMetal(control: HTMLElement) {
  return control.closest<HTMLElement>("[data-skin]")?.dataset.skin === skinId;
}

function activeTheme(): "dark" | "light" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

/**
 * The `superellipse()` parameter of the painted corners: 1 is round, 2 a squircle, 0 a bevel, below 0 curves inward.
 * Browsers resolve every `corner-shape` keyword to that function, and one that lacks the property paints round corners.
 */
function controlCornerCurve(styles: CSSStyleDeclaration) {
  const [, curve] = /superellipse\(([^)]+)\)/.exec(styles.getPropertyValue("corner-shape")) ?? [];
  if (curve === undefined) return roundCurve;
  if (curve.includes("infinity")) return curve.startsWith("-") ? -sharpestCurve : sharpestCurve;
  return Math.max(-sharpestCurve, Math.min(sharpestCurve, Number.parseFloat(curve)));
}

function controlKind(rect: DOMRectReadOnly, cornerRadii: CornerRadii, cornerCurve: number): "circle" | "pill" {
  if (cornerCurve !== roundCurve) return "pill";

  const minSide = Math.min(rect.width, rect.height);
  const isNearlySquare = rect.width <= rect.height * 1.18 && rect.height <= rect.width * 1.18;
  return isNearlySquare && Math.min(...cornerRadii) >= minSide / 2 - 0.5 ? "circle" : "pill";
}

function cornerLength(value: string, side: number) {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed)) return 0;
  return value.trim().split(" ")[0]?.endsWith("%") ? (parsed / 100) * side : parsed;
}

/** The four corners as CSS paints them: radii that overrun a side shrink together. */
function controlRadii(styles: CSSStyleDeclaration, rect: DOMRectReadOnly): CornerRadii {
  const width = Math.max(1, rect.width);
  const height = Math.max(1, rect.height);
  const topLeft = cornerLength(styles.borderTopLeftRadius, width);
  const topRight = cornerLength(styles.borderTopRightRadius, width);
  const bottomRight = cornerLength(styles.borderBottomRightRadius, width);
  const bottomLeft = cornerLength(styles.borderBottomLeftRadius, width);
  const fit = Math.min(
    1,
    width / (topLeft + topRight),
    width / (bottomLeft + bottomRight),
    height / (topLeft + bottomLeft),
    height / (topRight + bottomRight),
  );
  return [topLeft * fit, topRight * fit, bottomRight * fit, bottomLeft * fit];
}

function hasEvenCorners([topLeft, ...others]: CornerRadii) {
  return others.every((radius) => Math.abs(radius - topLeft) < 0.5);
}

function controlTuning(kind: LiquidMetalGeometry["kind"]) {
  return {
    ringCssPx: kind === "circle" ? 2 : 1.15,
    shaderScale: kind === "circle" ? 1.35 : 1.62,
  };
}

function measureControl(control: HTMLElement) {
  const rect = control.getBoundingClientRect();
  const styles = getComputedStyle(control);
  const cssWidth = Math.max(1, Math.round(rect.width));
  const cssHeight = Math.max(1, Math.round(rect.height));
  const cornerRadii = controlRadii(styles, rect);
  const cornerCurve = controlCornerCurve(styles);
  const kind = controlKind(rect, cornerRadii, cornerCurve);

  return {
    cssWidth,
    cssHeight,
    cornerRadii,
    cornerCurve,
    kind,
    ...controlTuning(kind),
  };
}

type CornerDirection = readonly [x: -1 | 1, y: -1 | 1];

/** One corner from its horizontal side to its vertical one, or back when `reversed`. An inward curve mirrors the outward one. */
function appendCorner(
  path: Path2D,
  [cx, cy]: readonly [number, number],
  radius: number,
  curve: number,
  direction: CornerDirection,
  reversed: boolean,
) {
  const power = 2 / 2 ** Math.abs(curve);
  for (let step = 0; step <= cornerSteps; step += 1) {
    const along = Math.sin((step / cornerSteps) * (Math.PI / 2)) ** power;
    const across = Math.sin((1 - step / cornerSteps) * (Math.PI / 2)) ** power;
    const [fromStart, fromEnd] = curve < 0 ? [1 - across, 1 - along] : [along, across];
    const [x, y] = reversed ? [fromEnd, fromStart] : [fromStart, fromEnd];
    path.lineTo(cx + direction[0] * x * radius, cy + direction[1] * y * radius);
  }
}

function controlOutline({ cornerRadii, cornerCurve }: LiquidMetalGeometry, dpr: number, width: number, height: number) {
  const path = new Path2D();
  const [topLeft, topRight, bottomRight, bottomLeft] = cornerRadii.map((radius) => radius * dpr);
  if (cornerCurve === roundCurve) {
    path.roundRect(0, 0, width, height, [topLeft, topRight, bottomRight, bottomLeft]);
    return path;
  }
  appendCorner(path, [width - topRight, topRight], topRight, cornerCurve, [1, -1], false);
  appendCorner(path, [width - bottomRight, height - bottomRight], bottomRight, cornerCurve, [1, 1], true);
  appendCorner(path, [bottomLeft, height - bottomLeft], bottomLeft, cornerCurve, [-1, 1], false);
  appendCorner(path, [topLeft, topLeft], topLeft, cornerCurve, [-1, -1], true);
  path.closePath();
  return path;
}

/** Keeps the shader only on the inner half of a stroke around the control's own outline, so the rim is as wide in a corner as on a side. */
function carveRing(maskState: LiquidMetalMaskState, ctx: CanvasRenderingContext2D, width: number, height: number, dpr: number) {
  const { geometry } = maskState;
  const key = [width, height, dpr, geometry.cornerCurve, ...geometry.cornerRadii.map((radius) => radius.toFixed(3))].join(":");
  if (maskState.cache?.key !== key) maskState.cache = { key, outline: controlOutline(geometry, dpr, width, height) };

  ctx.fill(maskState.cache.outline);
  ctx.strokeStyle = "#000";
  ctx.lineWidth = geometry.ringCssPx * dpr * 2;
  ctx.stroke(maskState.cache.outline);
}

/** metal-fx draws a round ring with one radius, so other corner shapes and uneven corners, such as a group's end segment, bring their own. */
function ringOptions(maskState: LiquidMetalMaskState) {
  const { cornerCurve, cornerRadii, cssHeight, cssWidth, kind, ringCssPx, shaderScale } = maskState.geometry;
  const drawsOwnRing = cornerCurve !== roundCurve || !hasEvenCorners(cornerRadii);
  const mask: MaskFn = (ctx, width, height, dpr) => carveRing(maskState, ctx, width, height, dpr);
  return {
    cornerRadius: Math.max(...cornerRadii),
    cssHeight,
    cssWidth,
    kind,
    mask: drawsOwnRing ? mask : null,
    ringCssPx,
    shaderScale,
  };
}

function createChromeNode<K extends keyof HTMLElementTagNameMap>(tagName: K, node: string) {
  const element = document.createElement(tagName);
  element.setAttribute("aria-hidden", "true");
  element.dataset.extensionNode = node;
  return element;
}

function primeControl(control: HTMLElement) {
  const previousStyle = {
    cornerShape: control.style.getPropertyValue("corner-shape"),
    isolation: control.style.isolation,
    overflow: control.style.overflow,
    position: control.style.position,
  };

  if (getComputedStyle(control).position === "static") {
    control.style.position = "relative";
  }
  control.style.isolation = "isolate";
  control.style.overflow = "visible";
  control.style.setProperty("corner-shape", "var(--corner-shape, round)");

  return previousStyle;
}

function restoreControl(control: HTMLElement, previousStyle: LiquidMetalAttachment["previousStyle"]) {
  control.style.isolation = previousStyle.isolation;
  control.style.overflow = previousStyle.overflow;
  control.style.position = previousStyle.position;
  if (previousStyle.cornerShape) {
    control.style.setProperty("corner-shape", previousStyle.cornerShape);
  } else {
    control.style.removeProperty("corner-shape");
  }
}

function cleanupStaleChrome(root: HTMLElement, attachments: Map<HTMLElement, LiquidMetalAttachment>) {
  const ownedNodes = new Set<Node>();
  for (const attachment of attachments.values()) {
    ownedNodes.add(attachment.canvas);
    ownedNodes.add(attachment.inner);
  }

  for (const node of root.querySelectorAll(chromeSelector)) {
    if (!ownedNodes.has(node)) node.remove();
  }

  for (const control of root.querySelectorAll<HTMLElement>('[data-liquid-metal="active"]')) {
    if (!attachments.has(control)) {
      delete control.dataset.liquidMetal;
      delete control.dataset.liquidMetalReady;
    }
  }
}

function attachControl(control: HTMLElement, attachments: Map<HTMLElement, LiquidMetalAttachment>) {
  if (attachments.has(control) || control.dataset.liquidMetal === "unsupported") return;

  const geometry = measureControl(control);
  const canvas = createChromeNode("canvas", canvasNode);
  const inner = createChromeNode("span", innerNode);
  const maskState: LiquidMetalMaskState = { geometry };

  const previousStyle = primeControl(control);
  control.prepend(canvas, inner);
  control.dataset.liquidMetal = "active";

  try {
    const instance = createInstance({
      hostCanvas: canvas,
      ...ringOptions(maskState),
      opacityMul: 1,
      onFirstCopy: () => {
        control.dataset.liquidMetalReady = "true";
      },
    });

    const resizeObserver = new ResizeObserver(() => {
      syncControlGeometry(control, instance, maskState);
    });
    resizeObserver.observe(control);

    const attachment: LiquidMetalAttachment = { canvas, inner, instance, maskState, previousStyle, resizeObserver };

    if (typeof IntersectionObserver !== "undefined") {
      attachment.intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          updateInstance(instance, { paused: !entry?.isIntersecting });
        },
        { rootMargin: "96px" },
      );
      attachment.intersectionObserver.observe(control);
    }

    attachments.set(control, attachment);
  } catch {
    canvas.remove();
    inner.remove();
    restoreControl(control, previousStyle);
    control.dataset.liquidMetal = "unsupported";
  }
}

function syncControlGeometry(control: HTMLElement, instance: MetalFxInstance, maskState: LiquidMetalMaskState) {
  const next = measureControl(control);
  maskState.geometry = next;
  updateInstance(instance, ringOptions(maskState));
}

function detachControl(control: HTMLElement, attachment: LiquidMetalAttachment) {
  attachment.resizeObserver.disconnect();
  attachment.intersectionObserver?.disconnect();
  destroyInstance(attachment.instance);
  attachment.canvas.remove();
  attachment.inner.remove();
  restoreControl(control, attachment.previousStyle);
  delete control.dataset.liquidMetal;
  delete control.dataset.liquidMetalReady;
}

function syncControls(root: HTMLElement, attachments: Map<HTMLElement, LiquidMetalAttachment>) {
  cleanupStaleChrome(root, attachments);

  if (!activeSkin()) {
    if (attachments.size > 0) setSharedPresetMode(null);
    for (const [control, attachment] of attachments) {
      detachControl(control, attachment);
    }
    attachments.clear();
    return;
  }

  const theme = activeTheme();
  // metal-fx only stills its cursor light under reduced motion: a zero-speed mode holds the shader on one frame.
  const mode = prefersReducedMotion(document.documentElement) ? { ...PRESETS[defaultPreset].modes[theme], speed: 0 } : null;
  setSharedMode(mode);
  setSharedPreset(defaultPreset, theme);

  // Attach new controls before detaching stale ones: metal-fx's shared WebGL context tears
  // down when instance count hits 0 and can't rebuild same-tick. Skin swaps remount whole
  // subtree, so attach-before-detach keeps count >0 across swap.
  for (const control of root.querySelectorAll<HTMLElement>(controlSelector)) {
    if (wearsLiquidMetal(control)) attachControl(control, attachments);
  }

  for (const [control, attachment] of attachments) {
    if (!root.contains(control) || !control.matches(controlSelector) || !wearsLiquidMetal(control)) {
      detachControl(control, attachment);
      attachments.delete(control);
    } else {
      control.dataset.liquidMetal = "active";
      syncControlGeometry(control, attachment.instance, attachment.maskState);
    }
  }
}

export function LiquidMetalSkinRuntime() {
  useEffect(() => {
    const root = document.body;
    const attachments = new Map<HTMLElement, LiquidMetalAttachment>();
    let syncRaf = 0;
    // Body-wide observer only runs while this skin is active (else burns callback on every
    // DOM mutation for nothing); documentElement attribute observer below stays always-on and
    // detects (de)activation.
    let domObserver: MutationObserver | null = null;

    const scheduleSync = () => {
      if (syncRaf !== 0) return;
      syncRaf = requestAnimationFrame(() => {
        syncRaf = 0;
        // Sync first (handles both attach and detach), then toggle observer to match skin state.
        syncControls(root, attachments);
        if (activeSkin()) {
          if (domObserver === null) {
            domObserver = new MutationObserver(scheduleSync);
            domObserver.observe(root, { childList: true, subtree: true });
          }
        } else if (domObserver !== null) {
          domObserver.disconnect();
          domObserver = null;
        }
      });
    };

    scheduleSync();

    const skinObserver = new MutationObserver(scheduleSync);
    skinObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-motion", "data-skin", "style"],
    });

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionQuery.addEventListener("change", scheduleSync);

    return () => {
      if (syncRaf !== 0) cancelAnimationFrame(syncRaf);
      skinObserver.disconnect();
      reducedMotionQuery.removeEventListener("change", scheduleSync);
      domObserver?.disconnect();
      domObserver = null;
      if (attachments.size > 0) setSharedPresetMode(null);
      for (const [control, attachment] of attachments) {
        detachControl(control, attachment);
      }
      attachments.clear();
    };
  }, []);

  return null;
}
