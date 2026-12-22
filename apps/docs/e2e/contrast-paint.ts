import type { JSHandle, Page } from "@playwright/test";
import { colorsIn, type GradientLine, type ImagePaint, imagePaint } from "./css-paint-values";

/**
 * Page text an open portalled surface paints over is hidden from the reader, so only the surface itself is
 * rated. A translucent surface blurs what it covers into the page color, which axe cannot model, so page
 * content lying wholly under a surface leaves the stack and the surface reads against the page beneath.
 */
async function markContentUnderSurfaces(page: Page) {
  await page.evaluate(() => {
    const surfaces = [...document.querySelectorAll("[data-surface]")].filter((node) => !node.closest("main") && node.checkVisibility());
    const covers = surfaces.map((surface) => surface.getBoundingClientRect());
    const overlaps = (box: DOMRect) =>
      covers.some((cover) => box.left < cover.right && box.right > cover.left && box.top < cover.bottom && box.bottom > cover.top);
    const inside = (box: DOMRect) =>
      covers.some((cover) => box.left >= cover.left && box.right <= cover.right && box.top >= cover.top && box.bottom <= cover.bottom);
    if (covers.length === 0) return;
    for (const element of document.querySelectorAll<HTMLElement>("main *")) {
      const box = element.getBoundingClientRect();
      if (!overlaps(box)) continue;
      element.setAttribute("data-under-surface", "");
      // Hiding the focused trigger would take its focus, and close the surface that focus holds open.
      if (inside(box) && !element.contains(document.activeElement)) element.style.visibility = "hidden";
    }
  });
}

async function hideEmptyOverlays(page: Page) {
  await page.evaluate(() => {
    // Chrome keeps the medium outline width on `outline: none`, so a stroke counts only when both halves are set.
    const strokes = (width: string, style: string) => width !== "0px" && style !== "none";
    const paints = (style: CSSStyleDeclaration) =>
      style.backgroundColor !== "rgba(0, 0, 0, 0)" ||
      style.backgroundImage !== "none" ||
      style.boxShadow !== "none" ||
      strokes(style.borderWidth, style.borderStyle) ||
      strokes(style.outlineWidth, style.outlineStyle);

    for (const element of document.querySelectorAll<HTMLElement>("*")) {
      if (element.textContent?.trim()) continue;
      const style = getComputedStyle(element);
      if (style.position !== "absolute" && style.position !== "fixed") continue;
      if (paints(style)) continue;
      element.setAttribute("data-hidden-overlay", "");
      element.style.display = "none";
    }
  });
}

/**
 * axe reads geometry, not paint, so a cropped preview still shadows the text beside it until the crop is
 * lifted. A lifted window keeps its full scroll height, so absolutely positioned content stays inside it.
 * Letting one window out grows it past the next one, so the pass repeats until nothing overflows.
 * An off-screen `content-visibility: auto` preview clips by paint containment axe cannot see, and its layout
 * containment hides the overflow from the window around it, so it renders in full before anything is measured.
 */
async function unclipCroppedContent(page: Page) {
  await page.evaluate(() => {
    for (const element of document.querySelectorAll<HTMLElement>("*")) {
      if (getComputedStyle(element).contentVisibility !== "auto") continue;
      element.setAttribute("data-unskipped", "");
      element.style.contentVisibility = "visible";
    }

    const overflows = (element: HTMLElement) => {
      const style = getComputedStyle(element);
      if (style.overflowY !== "hidden" && style.overflowY !== "clip") return false;
      return element.scrollHeight > element.clientHeight;
    };

    for (let cropped = true; cropped; ) {
      cropped = false;
      for (const element of document.querySelectorAll<HTMLElement>(":not([data-unclipped])")) {
        if (!overflows(element)) continue;
        element.setAttribute("data-unclipped", "");
        element.style.minHeight = `${element.scrollHeight}px`;
        element.style.overflow = "visible";
        element.style.height = "auto";
        element.style.maxHeight = "none";
        cropped = true;
      }
    }
  });
}

/** A pseudo-element can draw small marks around the content, such as rig's corner ticks, and leave the text's own background alone. */
async function hideSmallMarks(page: Page) {
  await page.evaluate(() => {
    const SMALL_MARK_PX = 16;
    const isSmallMark = ({ content, backgroundColor, backgroundImage, backgroundRepeat, backgroundSize }: CSSStyleDeclaration) =>
      content !== "none" &&
      backgroundColor === "rgba(0, 0, 0, 0)" &&
      backgroundImage !== "none" &&
      backgroundRepeat.split(", ").every((repeat) => repeat === "no-repeat") &&
      backgroundSize.split(/,? /).every((length) => length.endsWith("px") && Number.parseFloat(length) <= SMALL_MARK_PX);

    for (const host of document.querySelectorAll<HTMLElement>("*")) {
      const marks = ["before", "after"].filter((name) => isSmallMark(getComputedStyle(host, `::${name}`)));
      if (marks.length > 0) host.setAttribute("data-hidden-marks", marks.join(" "));
    }
  });
}

/** A part can paint its fill on a pseudo-element behind its content, such as the sidebar's blurred panel. */
async function moveBackdropsOntoTheirHosts(page: Page) {
  await page.evaluate(() => {
    const isUnpainted = (style: CSSStyleDeclaration) => style.backgroundColor === "rgba(0, 0, 0, 0)" && style.backgroundImage === "none";
    const isBackdrop = (style: CSSStyleDeclaration) =>
      style.content !== "none" && style.position === "absolute" && Number(style.zIndex) < 0 && !isUnpainted(style);

    for (const host of document.querySelectorAll<HTMLElement>("*")) {
      const pseudo = ["before", "after"].find((name) => isBackdrop(getComputedStyle(host, `::${name}`)));
      if (!pseudo || !isUnpainted(getComputedStyle(host))) continue;
      const { backgroundColor, backgroundImage } = getComputedStyle(host, `::${pseudo}`);
      host.style.backgroundColor = backgroundColor;
      host.style.backgroundImage = backgroundImage;
      host.setAttribute("data-moved-backdrop", pseudo);
    }
    const hidden = document.createElement("style");
    hidden.setAttribute("data-hides-read-pseudo-elements", "");
    hidden.textContent = ["before", "after"]
      .map((name) => `:is([data-moved-backdrop="${name}"], [data-hidden-marks~="${name}"])::${name} { content: none !important }`)
      .join("\n");
    document.head.append(hidden);
  });
}

/**
 * axe rates only text whose background it can resolve, so seven shapes are neutralised first: a gradient,
 * which it refuses outright, is replaced by the opaque composite of its worst-reading spot under the text; a text shadow,
 * which it refuses once it is layered, joins that composite wherever it reads worse than the fill; a stretched
 * link, which paints nothing yet hides everything under it, steps out of the way; a cropped preview, whose
 * off-window rect still counts as an overlap, is let out of its window; and a color Chrome serialises with an
 * exponent, which axe's parser rejects, is respelled in rgb; and a backdrop painted by a pseudo-element, which
 * axe never reads, moves onto the part that owns it, unless it draws
 * only small marks, which step out of the way. The composite lands on the text element, or on
 * the nearest ancestor that encloses its glyphs when `leading-none` lets them spill past its box, because axe
 * refuses a background that leaves part of the text uncovered.
 */
export async function makePaintMeasurable(page: Page) {
  await hideEmptyOverlays(page);
  await unclipCroppedContent(page);
  await markContentUnderSurfaces(page);
  await hideSmallMarks(page);
  await moveBackdropsOntoTheirHosts(page);
  const paintSources = await page.evaluateHandle(() => {
    const sources = new Map<Element, { image: string; shadow: string }>();
    for (const element of document.querySelectorAll("*")) {
      const style = getComputedStyle(element);
      sources.set(element, { image: style.backgroundImage, shadow: style.textShadow });
    }
    return sources;
  });
  const used = await paintSources.evaluate((sources) => ({
    images: [...new Set([...sources.values()].map(({ image }) => image))],
    shadows: [...new Set([...sources.values()].map(({ shadow }) => shadow))],
  }));
  await flattenPaint(page, {
    paintSources,
    images: Object.fromEntries(used.images.map((image) => [image, imagePaint(image)])),
    shadows: Object.fromEntries(used.shadows.map((shadow) => [shadow, colorsIn(shadow)])),
  });
  await paintSources.dispose();
}

type NamedPaint = {
  paintSources: JSHandle<Map<Element, { image: string; shadow: string }>>;
  images: Record<string, ImagePaint>;
  shadows: Record<string, string[]>;
};

async function flattenPaint(page: Page, named: NamedPaint) {
  await page.evaluate(({ paintSources, images, shadows: namedShadows }) => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("no 2d context to resolve colors with");

    type Pixel = [number, number, number, number];

    // A rejected color leaves fillStyle untouched, so each layer starts from a known one to fail loudly instead of silently.
    const pixel = (...layers: string[]): Pixel => {
      context.clearRect(0, 0, 1, 1);
      for (const layer of layers) {
        context.fillStyle = "#000000";
        context.fillStyle = layer;
        context.fillRect(0, 0, 1, 1);
      }
      const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
      return [red, green, blue, alpha];
    };

    const channel = (value: number) => {
      const ratio = value / 255;
      return ratio <= 0.04045 ? ratio / 12.92 : ((ratio + 0.055) / 1.055) ** 2.4;
    };
    const luminance = ([red, green, blue]: Pixel) => 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue);
    const contrast = (one: number, other: number) => (Math.max(one, other) + 0.05) / (Math.min(one, other) + 0.05);
    const opaque = ([red, green, blue]: Pixel) => `rgb(${red} ${green} ${blue})`;
    const css = ([red, green, blue, alpha]: Pixel) => `rgb(${red} ${green} ${blue} / ${alpha / 255})`;

    // CSS interpolates gradients with alpha premultiplied, so a fade to transparent keeps its hue instead of sliding to black.
    const premultiplied = ([red, green, blue, alpha]: Pixel): Pixel => [
      (red * alpha) / 255,
      (green * alpha) / 255,
      (blue * alpha) / 255,
      alpha,
    ];
    const straight = ([red, green, blue, alpha]: Pixel): Pixel =>
      alpha === 0
        ? [0, 0, 0, 0]
        : [Math.round((red * 255) / alpha), Math.round((green * 255) / alpha), Math.round((blue * 255) / alpha), alpha];

    const mixed = (one: Pixel, other: Pixel, progress: number): Pixel => {
      const [from, to] = [premultiplied(one), premultiplied(other)];
      const mix = (band: number, end: number) => band + (end - band) * progress;
      return straight([mix(from[0], to[0]), mix(from[1], to[1]), mix(from[2], to[2]), mix(from[3], to[3])]);
    };

    const stopAt = (stops: Pixel[], position: number): Pixel => {
      const span = (stops.length - 1) * position;
      const index = Math.min(Math.floor(span), stops.length - 2);
      return mixed(stops[index], stops[index + 1], span - index);
    };

    type Point = { x: number; y: number };
    type PlacedGradient = { stops: { color: Pixel; at: number }[]; progressAt: (point: Point) => number };

    const placedGradient = (node: HTMLElement, { angle, stops }: GradientLine): PlacedGradient => {
      const radians = (angle * Math.PI) / 180;
      const [across, down] = [Math.sin(radians), -Math.cos(radians)];
      const box = node.getBoundingClientRect();
      const length = Math.max(Math.abs(box.width * across) + Math.abs(box.height * down), 1);
      const progressAt = ({ x, y }: Point) =>
        0.5 + ((x - box.left - box.width / 2) * across + (y - box.top - box.height / 2) * down) / length;
      return { stops: stops.map(({ color, at }) => ({ color: pixel(color), at })), progressAt };
    };

    const placedColor = ({ stops, progressAt }: PlacedGradient, point: Point) => {
      const progress = progressAt(point);
      const next = stops.findIndex(({ at }) => at >= progress);
      if (next === -1) return stops[stops.length - 1].color;
      if (next === 0) return stops[0].color;
      const [from, to] = [stops[next - 1], stops[next]];
      return mixed(from.color, to.color, (progress - from.at) / (to.at - from.at));
    };

    type Layer = { node: HTMLElement; color: string; stops: Pixel[]; placed: PlacedGradient | null };

    const layerOf = (node: HTMLElement): Layer => {
      const style = getComputedStyle(node);
      const paint = images[paintSources.get(node)?.image ?? "none"];
      const line = style.backgroundSize === "auto" ? paint?.line : null;
      return {
        node,
        color: style.backgroundColor,
        stops: paint?.colors.map((color) => pixel(color)) ?? [],
        placed: line ? placedGradient(node, line) : null,
      };
    };

    const contains = (box: DOMRect, x: number, y: number) => x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;

    /** A positioned child painted behind the text, such as a tab's sliding indicator, without being its ancestor. */
    const paintingChild = (child: Element): { box: DOMRect; layer: Layer }[] => {
      if (!(child instanceof HTMLElement) || child.textContent?.trim()) return [];
      const style = getComputedStyle(child);
      if (style.position !== "absolute" || style.visibility === "hidden") return [];
      const layer = layerOf(child);
      if (layer.stops.length === 0 && pixel(layer.color)[3] === 0) return [];
      return [{ box: child.getBoundingClientRect(), layer }];
    };
    const paintingChildren = new Map<HTMLElement, { box: DOMRect; layer: Layer }[]>();
    const positionedBackdrops = (node: HTMLElement, chain: Element | null, x: number, y: number) => {
      const children = paintingChildren.get(node) ?? [...node.children].flatMap(paintingChild);
      paintingChildren.set(node, children);
      return children.filter(({ box, layer }) => layer.node !== chain && contains(box, x, y)).map(({ layer }) => layer);
    };

    /** Every paint under the glyph, glyph-side first, down to the opaque one that ends the stack. */
    const paintStack = (element: HTMLElement) => {
      const layers: Layer[] = [];
      const box = element.getBoundingClientRect();
      const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
      let chain: Element | null = null;
      for (let node: HTMLElement | null = element; node; chain = node, node = node.parentElement) {
        const layer = layerOf(node);
        layers.push(...positionedBackdrops(node, chain, x, y), layer);
        if (pixel(layer.color)[3] === 255) return layers;
      }
      return null;
    };

    type Spot = { point: Point; position: number; shadows: Pixel[] };

    const layerPaint = (layer: Layer, { point, position }: Spot) => {
      if (layer.placed) return placedColor(layer.placed, point);
      return layer.stops.length > 1 ? stopAt(layer.stops, position) : layer.stops[0];
    };

    const backdropAt = (layers: Layer[], spot: Spot) => {
      const paints: string[] = [];
      for (const layer of [...layers].reverse()) {
        paints.push(layer.color);
        if (layer.stops.length > 0) paints.push(css(layerPaint(layer, spot)));
      }
      return spot.shadows.reduce((under, shadow) => pixel(opaque(under), css(shadow)), pixel(...paints));
    };

    const glyphBoxes = (element: HTMLElement) => {
      const range = document.createRange();
      return [...element.childNodes].flatMap((child) => {
        if (child.nodeType !== Node.TEXT_NODE) return [];
        range.selectNodeContents(child);
        return [...range.getClientRects()];
      });
    };

    const SAMPLE_POSITIONS = [0, 0.25, 0.5, 0.75, 1];
    const samplePoints = (element: HTMLElement): Point[] => {
      const boxes = glyphBoxes(element);
      const left = Math.min(...boxes.map((box) => box.left));
      const right = Math.max(...boxes.map((box) => box.right));
      const top = Math.min(...boxes.map((box) => box.top));
      const bottom = Math.max(...boxes.map((box) => box.bottom));
      return SAMPLE_POSITIONS.flatMap((across) =>
        SAMPLE_POSITIONS.map((down) => ({ x: left + (right - left) * across, y: top + (bottom - top) * down })),
      );
    };

    /** The glyph's edge meets the plain fill on one side and its own shadow on the other, so both are read. */
    const sampleSpots = (element: HTMLElement, layers: Layer[], shadows: Pixel[]): Spot[] => {
      const points = layers.some((layer) => layer.placed) ? samplePoints(element) : [{ x: 0, y: 0 }];
      const positions = layers.some((layer) => layer.stops.length > 1 && !layer.placed) ? SAMPLE_POSITIONS : [0];
      const shadings = shadows.length > 0 ? [[], shadows] : [[]];
      return points.flatMap((point) => positions.flatMap((position) => shadings.map((shading) => ({ point, position, shadows: shading }))));
    };

    const worstReading = (element: HTMLElement, layers: Layer[], shadows: Pixel[]) => {
      const glyph = getComputedStyle(element).color;
      const readings = sampleSpots(element, layers, shadows).map((spot) => {
        const backdrop = backdropAt(layers, spot);
        return { spot, readability: contrast(luminance(pixel(opaque(backdrop), glyph)), luminance(backdrop)) };
      });
      return readings.reduce((lowest, candidate) => (candidate.readability < lowest.readability ? candidate : lowest));
    };

    const enclosesOwnGlyphs = (node: HTMLElement, element: HTMLElement) => {
      const box = node.getBoundingClientRect();
      return glyphBoxes(element).every(
        (glyphs) => glyphs.top >= box.top && glyphs.bottom <= box.bottom && glyphs.left >= box.left && glyphs.right <= box.right,
      );
    };

    const paintDepth = (element: HTMLElement, layers: Layer[]) => {
      const gradient = layers.findIndex((layer) => layer.stops.length > 1);
      const deepest = gradient === -1 ? layers.length - 1 : gradient;
      const enclosing = layers.slice(0, deepest).findIndex((layer) => enclosesOwnGlyphs(layer.node, element));
      return enclosing === -1 ? deepest : enclosing;
    };

    const flattenings = new Map<HTMLElement, { readability: number; color: string }>();
    const shadowed: HTMLElement[] = [];
    const shadowsBehind = (element: HTMLElement) =>
      (namedShadows[paintSources.get(element)?.shadow ?? "none"] ?? []).map((color) => pixel(color));
    const writesText = (element: HTMLElement) =>
      [...element.childNodes].some((child) => child.nodeType === Node.TEXT_NODE && child.textContent?.trim());

    const keepWorst = (node: HTMLElement, readability: number, color: string) => {
      const kept = flattenings.get(node);
      if (!kept || readability < kept.readability) flattenings.set(node, { readability, color });
    };

    const recordFlattening = (element: HTMLElement) => {
      const layers = writesText(element) ? paintStack(element) : null;
      if (!layers) return;
      const shadows = shadowsBehind(element);
      if (shadows.length > 0) shadowed.push(element);
      else if (!layers.some((layer) => layer.stops.length > 1)) return;
      const worst = worstReading(element, layers, shadows);
      const depth = paintDepth(element, layers);
      keepWorst(layers[depth].node, worst.readability, opaque(backdropAt(layers.slice(depth), worst.spot)));
    };
    for (const element of document.querySelectorAll<HTMLElement>("*")) recordFlattening(element);

    /** axe looks behind a scroll container at its center only, which can be another part of the page than the one behind the text. */
    const fillTransparentScroller = (element: HTMLElement) => {
      const style = getComputedStyle(element);
      const scrolls = [style.overflowX, style.overflowY].some((overflow) => overflow === "auto" || overflow === "scroll");
      if (!scrolls || flattenings.has(element) || pixel(style.backgroundColor)[3] === 255) return;
      const layers = paintStack(element);
      if (!layers || layers.some((layer) => layer.stops.length > 0)) return;
      flattenings.set(element, { readability: 0, color: opaque(backdropAt(layers, { point: { x: 0, y: 0 }, position: 0, shadows: [] })) });
    };
    for (const element of document.querySelectorAll<HTMLElement>("*")) fillTransparentScroller(element);

    for (const element of shadowed) {
      element.setAttribute("data-dropped-shadow", "");
      element.style.textShadow = "none";
    }

    for (const [node, { color }] of flattenings) {
      node.setAttribute("data-flattened-gradient", "");
      node.style.backgroundColor = color;
      node.style.backgroundImage = "none";
    }

    // Chrome also serialises a powerless hue as `none` (an achromatic `oklch(from …)`), which axe cannot parse either.
    const UNPARSEABLE_COLOR = /\de[+-]?\d|\bnone\b/;
    const respellExponentColors = (element: HTMLElement) => {
      const style = getComputedStyle(element);
      for (const property of ["color", "background-color"]) {
        const value = style.getPropertyValue(property);
        if (!UNPARSEABLE_COLOR.test(value)) continue;
        element.setAttribute("data-respelled-color", "");
        element.style.setProperty(property, css(pixel(value)));
      }
    };
    for (const element of document.querySelectorAll<HTMLElement>("*")) respellExponentColors(element);
  }, named);
}

export async function restorePaint(page: Page) {
  await page.evaluate(() => {
    document.querySelector("[data-hides-read-pseudo-elements]")?.remove();
    const borrowedStyles = {
      "data-hidden-marks": [],
      "data-moved-backdrop": ["background-color", "background-image"],
      "data-flattened-gradient": ["background-color", "background-image"],
      "data-dropped-shadow": ["text-shadow"],
      "data-respelled-color": ["color", "background-color"],
      "data-hidden-overlay": ["display"],
      "data-under-surface": ["visibility"],
      "data-unskipped": ["content-visibility"],
      "data-unclipped": ["overflow", "height", "max-height", "min-height"],
    };
    for (const [mark, properties] of Object.entries(borrowedStyles)) {
      for (const element of document.querySelectorAll<HTMLElement>(`[${mark}]`)) {
        for (const property of properties) element.style.removeProperty(property);
        element.removeAttribute(mark);
      }
    }
  });
}
