import { familyAttribute, familyClass } from "@/scripts/control-anatomy";
import {
  THEME_AUDIT_PAIRS,
  type ThemeAuditAnatomy,
  type ThemeAuditNode,
  type ThemeAuditPair,
  type ThemeAuditResult,
} from "./audit-contract";

type Rgb = [number, number, number];

type ResolvedPaint = {
  css: string;
  pixels: Rgb[];
};

const WHITE: Rgb = [255, 255, 255];
const GRADIENT_SAMPLE_STEPS = 16;
const CSS_COLOR_FUNCTIONS: Record<string, true> = {
  rgb: true,
  rgba: true,
  hsl: true,
  hsla: true,
  hwb: true,
  lab: true,
  lch: true,
  oklab: true,
  oklch: true,
  color: true,
};

function channelLuminance(channel: number): number {
  const normalized = channel / 255;
  return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
}

function luminance([red, green, blue]: Rgb): number {
  return 0.2126 * channelLuminance(red) + 0.7152 * channelLuminance(green) + 0.0722 * channelLuminance(blue);
}

function contrastRatio(foreground: Rgb, background: Rgb): number {
  const foregroundLuminance = luminance(foreground);
  const backgroundLuminance = luminance(background);
  return (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) / (Math.min(foregroundLuminance, backgroundLuminance) + 0.05);
}

function rgbCss([red, green, blue]: Rgb): string {
  return `rgb(${red} ${green} ${blue})`;
}

type PixelPainter = (layers: string[], topOpacity?: number) => Rgb;

/** Reading a pixel back stalls on the canvas, and a theme paints the same few stacks over and over. */
function createPixelPainter(): PixelPainter {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas 2D context unavailable");
  const knownPixels = new Map<string, Rgb>();
  return (layers, topOpacity = 1) => {
    const stack = `${topOpacity} ${layers.join(" / ")}`;
    const pixel = knownPixels.get(stack) ?? paintPixel(context, layers, topOpacity);
    knownPixels.set(stack, pixel);
    return pixel;
  };
}

function paintPixel(context: CanvasRenderingContext2D, layers: string[], topOpacity: number): Rgb {
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = "#fff";
  context.fillRect(0, 0, 1, 1);
  for (const [index, color] of layers.entries()) {
    context.globalAlpha = index === layers.length - 1 ? topOpacity : 1;
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
  }
  context.globalAlpha = 1;
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return [red, green, blue];
}

function uniquePixels(pixels: Rgb[]): Rgb[] {
  const seen = new Set<string>();
  return pixels.filter((pixel) => {
    const key = pixel.join(",");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function closingParenthesisIndex(value: string, openIndex: number): number {
  let depth = 1;
  for (let index = openIndex + 1; index < value.length; index += 1) {
    if (value[index] === "(") depth += 1;
    if (value[index] !== ")") continue;
    depth -= 1;
    if (depth === 0) return index + 1;
  }
  return -1;
}

function extractCssColors(paint: string): string[] {
  const colors: string[] = [];
  let cursor = 0;
  while (cursor < paint.length) {
    const functionStart = paint.slice(cursor).search(/[a-z][a-z0-9-]*\(/i);
    if (functionStart < 0) break;
    const nameStart = cursor + functionStart;
    const open = paint.indexOf("(", nameStart);
    const name = paint.slice(nameStart, open).toLowerCase();
    const close = closingParenthesisIndex(paint, open);
    if (close < 0) break;
    if (CSS_COLOR_FUNCTIONS[name]) {
      colors.push(paint.slice(nameStart, close));
      cursor = close;
      continue;
    }
    cursor = open + 1;
  }
  return colors;
}

function mixChannel(from: number, to: number, progress: number) {
  return Math.round(from + (to - from) * progress);
}

function interpolatePixels(from: Rgb, to: Rgb): Rgb[] {
  return Array.from({ length: GRADIENT_SAMPLE_STEPS + 1 }, (_, index) => {
    const progress = index / GRADIENT_SAMPLE_STEPS;
    return [mixChannel(from[0], to[0], progress), mixChannel(from[1], to[1], progress), mixChannel(from[2], to[2], progress)];
  });
}

function sampleBackground(element: HTMLElement, backdrops: Rgb[], paintLayers: PixelPainter): ResolvedPaint | null {
  const styles = getComputedStyle(element);
  const color = styles.backgroundColor;
  const image = styles.backgroundImage;
  const colorPixels = backdrops.map((backdrop) => paintLayers([rgbCss(backdrop), color]));
  if (image === "none") return { css: color, pixels: uniquePixels(colorPixels) };
  if (image.includes("url(")) return null;

  const gradientColors = extractCssColors(image);
  if (gradientColors.length === 0) return null;
  const pixels = colorPixels.flatMap((colorPixel) => {
    const stops = gradientColors.map((gradientColor) => paintLayers([rgbCss(colorPixel), gradientColor]));
    if (stops.length === 1) return stops;
    return stops.slice(0, -1).flatMap((stop, index) => interpolatePixels(stop, stops[index + 1]));
  });
  return { css: image, pixels: uniquePixels(pixels) };
}

function minimumContrast(foreground: string, opacity: number, backgrounds: Rgb[], paintLayers: PixelPainter): number {
  return Math.min(
    ...backgrounds.map((background) => {
      const foregroundPixel = paintLayers([rgbCss(background), foreground], opacity);
      return contrastRatio(foregroundPixel, background);
    }),
  );
}

/** Opacity on the glyph's part, or on a wrapper between it and its backdrop, fades the glyph and never the backdrop. */
function opacityAbove(element: HTMLElement, backdrop: HTMLElement): number {
  let opacity = 1;
  for (let node: HTMLElement | null = element; node && node !== backdrop; node = node.parentElement) {
    opacity *= Number.parseFloat(getComputedStyle(node).opacity);
  }
  return opacity;
}

function unresolvedResult(pair: ThemeAuditPair, resolvedForeground: string | null, resolvedBackground: string | null): ThemeAuditResult {
  return { ...pair, ratio: null, status: "unresolved", resolvedForeground, resolvedBackground };
}

function buildAnatomy(parent: HTMLElement, anatomy: ThemeAuditAnatomy, tag: string): [HTMLElement, ...HTMLElement[]] {
  const build = (node: ThemeAuditNode, host: HTMLElement, last: boolean) => {
    const element = document.createElement(last ? tag : "div");
    for (const [name, value] of Object.entries(node.attributes)) element.setAttribute(name, value);
    const family = node.attributes[familyAttribute];
    if (family) element.classList.add(familyClass(family));
    if (node.style) element.style.cssText = node.style;
    host.append(element);
    return element;
  };
  const [root, ...rest] = anatomy;
  const chain: [HTMLElement, ...HTMLElement[]] = [build(root, parent, rest.length === 0)];
  for (const [index, node] of rest.entries()) chain.push(build(node, painted(chain), index === rest.length - 1));
  return chain;
}

function painted(chain: [HTMLElement, ...HTMLElement[]]) {
  return chain[chain.length - 1];
}

function buildPaintLayer(parent: HTMLElement, paint: string): HTMLElement {
  const element = document.createElement("div");
  element.style.cssText = `width:100%;height:100%;background:${paint}`;
  parent.append(element);
  return element;
}

/** Ancestors in an anatomy chain paint too, so each one is sampled; only its last node owns the pair's token. */
type PaintElement = { element: HTMLElement; token?: string };

function buildPaintElements(container: HTMLElement, pair: ThemeAuditPair): { parent: HTMLElement; elements: PaintElement[] } {
  const definitions = [
    ...(pair.underlays ?? []).map((token) => ({ token, paint: undefined, anatomy: undefined })),
    { token: pair.surface, paint: pair.surfacePaint, anatomy: pair.surfaceAnatomy },
    { token: pair.background, paint: pair.backgroundPaint, anatomy: pair.backgroundAnatomy },
  ];
  const elements: PaintElement[] = [];
  let parent = container;
  for (const { token, paint, anatomy } of definitions) {
    if (!anatomy) {
      parent = buildPaintLayer(parent, paint ?? `var(${token})`);
      elements.push({ element: parent, token });
      continue;
    }
    const chain = buildAnatomy(parent, anatomy, "div");
    parent = painted(chain);
    // A state fill paints only under a pointer the audit cannot hold, so its knob is forced onto the part —
    // as a color, since the part keeps painting the gradient its own rules give it while hovered.
    if (paint) parent.style.backgroundColor = paint;
    elements.push(...chain.map((element) => ({ element, token: element === parent ? token : undefined })));
  }
  return { parent, elements };
}

function buildForeground(parent: HTMLElement, pair: ThemeAuditPair, measuresOutline: boolean): HTMLElement {
  const foreground = pair.foregroundAnatomy
    ? painted(buildAnatomy(parent, pair.foregroundAnatomy, measuresOutline ? "button" : "span"))
    : parent.appendChild(document.createElement("span"));
  if (!pair.foregroundAnatomy) foreground.style.color = `var(${pair.foreground})`;
  foreground.textContent = "Ag";
  return foreground;
}

function resolveForeground(
  pair: ThemeAuditPair,
  foreground: HTMLElement,
  measuresOutline: boolean,
): { paint: string | null; dependenciesResolve: boolean; insideOutline: boolean } {
  const styles = getComputedStyle(foreground);
  const dependenciesResolve = (pair.dependencies ?? []).every((token) => styles.getPropertyValue(token).trim().length > 0);
  const paintedByRecipe = Boolean(pair.foregroundAnatomy ?? pair.backgroundAnatomy ?? pair.surfaceAnatomy);
  const tokenDeclared = paintedByRecipe || styles.getPropertyValue(pair.foreground).trim().length > 0;
  const measured = measuresOutline ? outlineIndicator(foreground, styles) : styles.color;
  return {
    paint: tokenDeclared ? measured : null,
    dependenciesResolve,
    insideOutline: measuresOutline && Number.parseFloat(styles.outlineOffset) < 0,
  };
}

/** Such a part paints its letters with its background and leaves the box around them empty. */
const clipsBackgroundToText = (element: HTMLElement) => getComputedStyle(element).backgroundClip === "text";

function resolveBackground(elements: readonly PaintElement[], paintLayers: PixelPainter): ResolvedPaint | null {
  let pixels = [WHITE];
  let css: string | null = null;
  for (const { element, token } of elements) {
    if (token && getComputedStyle(element).getPropertyValue(token).trim().length === 0) return null;
    if (clipsBackgroundToText(element)) continue;
    const paint = sampleBackground(element, pixels, paintLayers);
    if (!paint) return null;
    pixels = paint.pixels;
    css = paint.css;
  }
  return css ? { css, pixels } : null;
}

const samePixels = (left: Rgb[], right: Rgb[]) =>
  left.length === right.length && left.every((pixel, index) => pixel.join() === right[index].join());

/**
 * A glyph reads against whatever its own part fills, which hides the chain behind it: a skin whose active
 * tab paints its own face is read on that face, not on the indicator the core geometry puts underneath.
 * A part that fills nothing keeps the chain, css label included, so the report still names the paint it sees.
 */
function backdropUnder(element: HTMLElement, chain: ResolvedPaint, paintLayers: PixelPainter): ResolvedPaint | null {
  if (clipsBackgroundToText(element)) return chain;
  const own = sampleBackground(element, chain.pixels, paintLayers);
  if (!own) return null;
  return samePixels(own.pixels, chain.pixels) ? chain : own;
}

/** The letters a clipped background paints, with the text color over it. */
function clippedLetters(element: HTMLElement, behind: Rgb[], textColor: string, paintLayers: PixelPainter): Rgb[] {
  const paint = sampleBackground(element, behind, paintLayers);
  return (paint?.pixels ?? []).map((pixel) => paintLayers([rgbCss(pixel), textColor]));
}

type AuditSpecimen = {
  pair: ThemeAuditPair;
  container: HTMLElement;
  parent: HTMLElement;
  elements: PaintElement[];
  foreground: HTMLElement;
};

function buildSpecimen(pair: ThemeAuditPair): AuditSpecimen {
  const container = document.createElement("div");
  container.style.cssText = "position:fixed;left:-10000px;top:0;width:64px;height:64px;contain:strict;pointer-events:none";
  const { parent, elements } = buildPaintElements(container, pair);
  return { pair, container, parent, elements, foreground: buildForeground(parent, pair, pair.measure === "outline") };
}

function measureSpecimen({ pair, parent, elements, foreground }: AuditSpecimen, paintLayers: PixelPainter): ThemeAuditResult {
  const measuresOutline = pair.measure === "outline";
  const resolvedForeground = resolveForeground(pair, foreground, measuresOutline);
  const resolvedBackground = resolveBackground(elements, paintLayers);
  const paintsOverChain = !measuresOutline || resolvedForeground.insideOutline;
  const comparisonBackground =
    resolvedBackground && paintsOverChain ? backdropUnder(foreground, resolvedBackground, paintLayers) : resolvedBackground;
  const opacity = opacityAbove(foreground, parent);
  if (!resolvedForeground.paint || !resolvedForeground.dependenciesResolve || !comparisonBackground) {
    return unresolvedResult(pair, resolvedForeground.paint, comparisonBackground?.css ?? null);
  }
  const clipped = measuresOutline ? undefined : [...elements.map(({ element }) => element), foreground].findLast(clipsBackgroundToText);
  const letters = clipped
    ? clippedLetters(clipped, comparisonBackground.pixels, resolvedForeground.paint, paintLayers).map(rgbCss)
    : [resolvedForeground.paint];
  const ratio = Math.min(...letters.map((letter) => minimumContrast(letter, opacity, comparisonBackground.pixels, paintLayers)));
  return {
    ...pair,
    ratio,
    status: ratio >= pair.threshold ? "pass" : "fail",
    resolvedForeground: resolvedForeground.paint,
    resolvedBackground: comparisonBackground.css,
  };
}

/**
 * An indicator paints no pixel when a skin zeroes it to `none`/`0px`, and none the user can see when
 * the skin clips the control's own box — a clip-path or hidden overflow eats an outward outline the
 * same way it ate the box-shadow ring it replaced. Either way there is no color to measure.
 */
function outlineIndicator(element: HTMLElement, styles: CSSStyleDeclaration): string | null {
  if (!element.matches(":focus-visible")) return null;
  if (styles.outlineStyle === "none" || Number.parseFloat(styles.outlineWidth) === 0) return null;
  const clipped = styles.clipPath !== "none" || styles.overflow !== "visible";
  if (clipped && Number.parseFloat(styles.outlineOffset) >= 0) return null;
  return styles.outlineColor;
}

/** Focused before its first style, so a part that transitions its outline is read at rest. */
function auditFocusedSpecimen(mount: HTMLElement, specimen: AuditSpecimen, paintLayers: PixelPainter): ThemeAuditResult {
  mount.append(specimen.container);
  specimen.foreground.focus();
  const result = measureSpecimen(specimen, paintLayers);
  specimen.container.remove();
  return result;
}

export function auditTheme(root: HTMLElement, pairs: readonly ThemeAuditPair[] = THEME_AUDIT_PAIRS): ThemeAuditResult[] {
  const paintLayers = createPixelPainter();
  const mount = root === document.documentElement ? document.body : root;
  const specimens = pairs.map(buildSpecimen);

  // Mounting and reading pair by pair restyles the document once per pair, so every color is read from one mount.
  const colorSpecimens = specimens.filter(({ pair }) => pair.measure !== "outline");
  mount.append(...colorSpecimens.map(({ container }) => container));
  const results = new Map(colorSpecimens.map((specimen) => [specimen.pair, measureSpecimen(specimen, paintLayers)]));
  for (const { container } of colorSpecimens) container.remove();

  return specimens.map((specimen) => results.get(specimen.pair) ?? auditFocusedSpecimen(mount, specimen, paintLayers));
}

/** Pairs that read one part on several surfaces share its specimen: only the surface under it has to change. */
function pairsByAnatomy(pairs: readonly ThemeAuditPair[]): ThemeAuditPair[][] {
  const groups = new Map<ThemeAuditPair | ThemeAuditAnatomy, ThemeAuditPair[]>();
  for (const pair of pairs) {
    const part = pair.backgroundAnatomy ?? pair;
    const group = groups.get(part);
    if (group) group.push(pair);
    else groups.set(part, [pair]);
  }
  return [...groups.values()];
}

function onSurfaceOf(pair: ThemeAuditPair, specimen: AuditSpecimen): AuditSpecimen {
  if (pair === specimen.pair) return specimen;
  const [surface, ...part] = specimen.elements;
  surface.element.style.background = pair.surfacePaint ?? `var(${pair.surface})`;
  return {
    ...specimen,
    pair,
    elements: [
      { ...surface, token: pair.surface },
      ...part.map((painter) => (painter.element === specimen.parent ? { ...painter, token: pair.background } : painter)),
    ],
  };
}

const PARTS_PER_SLICE = 20;

/**
 * The same color audit, handed back after every slice so that the caller decides when the next one may hold the page.
 * A slice mounts its own specimens alone: the page lays out everything that is mounted each time it draws.
 */
export function* auditThemeInSlices(pairs: readonly ThemeAuditPair[]): Generator<undefined, ThemeAuditResult[], undefined> {
  const paintLayers = createPixelPainter();
  const parts = pairsByAnatomy(pairs);
  const results = new Map<ThemeAuditPair, ThemeAuditResult>();
  // Outside the body, where no skin runtime decorates the specimens.
  const mount = document.createElement("div");
  document.documentElement.append(mount);
  try {
    for (let start = 0; start < parts.length; start += PARTS_PER_SLICE) {
      const slice = parts.slice(start, start + PARTS_PER_SLICE).map((group) => ({ group, specimen: buildSpecimen(group[0]) }));
      mount.replaceChildren(...slice.map(({ specimen }) => specimen.container));
      // Every surface of the slice changes before any is read, so the page restyles once per surface and not once per part.
      const surfaceCount = Math.max(...slice.map(({ group }) => group.length));
      for (let surface = 0; surface < surfaceCount; surface += 1) {
        const surfaced = slice.flatMap(({ group, specimen }) => (group[surface] ? [onSurfaceOf(group[surface], specimen)] : []));
        for (const specimen of surfaced) results.set(specimen.pair, measureSpecimen(specimen, paintLayers));
      }
      mount.replaceChildren();
      yield;
    }
    return pairs.flatMap((pair) => results.get(pair) ?? []);
  } finally {
    mount.remove();
  }
}
