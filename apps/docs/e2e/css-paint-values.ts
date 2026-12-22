const COLOR_FUNCTION = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(/;

const DIRECTIONS: Record<string, number> = { "to top": 0, "to right": 90, "to bottom": 180, "to left": 270 };

export type LineStop = { color: string; at: number };
type WrittenStop = { color: string; at: number | null };
export type GradientLine = { angle: number; stops: LineStop[] };
export type ImagePaint = { colors: string[]; line: GradientLine | null };

/** Commas and spaces inside a function stay with it: "a(1, 2), b" splits into "a(1, 2)" and "b". */
function splitOutsideParentheses(source: string, separator: "," | " ") {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (const [index, character] of [...source].entries()) {
    if (character === "(") depth += 1;
    if (character === ")") depth -= 1;
    if (character !== separator || depth > 0) continue;
    parts.push(source.slice(start, index));
    start = index + 1;
  }
  return [...parts, source.slice(start)].map((part) => part.trim()).filter(Boolean);
}

const insideFunction = (call: string) => call.slice(call.indexOf("(") + 1, -1);

const isFunctionCall = (value: string) => /^[a-z-]+\(.*\)$/.test(value);

/** Every color a computed `background-image` or `text-shadow` names, in the order it names them. */
export function colorsIn(source: string): string[] {
  return splitOutsideParentheses(source, ",").flatMap((part) =>
    splitOutsideParentheses(part, " ").flatMap((value) => {
      if (COLOR_FUNCTION.test(value)) return [value];
      return isFunctionCall(value) ? colorsIn(insideFunction(value)) : [];
    }),
  );
}

function gradientAngle(prelude: string) {
  if (/^-?[\d.]+deg$/.test(prelude)) return Number.parseFloat(prelude);
  return DIRECTIONS[prelude] ?? null;
}

/** Stops without a position spread evenly between their neighbours, and none falls before the one it follows. */
function spreadStops(stops: WrittenStop[]): LineStop[] {
  const spread: LineStop[] = [];
  for (const [index, { color, at }] of stops.entries()) {
    const before = spread.at(-1)?.at ?? 0;
    const placedAhead = stops.slice(index).findIndex((stop) => stop.at !== null);
    const stepsAhead = placedAhead === -1 ? stops.length - 1 - index : placedAhead;
    const end = stops[index + stepsAhead]?.at ?? 1;
    const evenly = index === 0 ? 0 : before + (end - before) / (stepsAhead + 1);
    spread.push({ color, at: Math.max(before, at ?? evenly) });
  }
  return spread;
}

function colorStops(part: string): WrittenStop[] | null {
  const [color, ...positions] = splitOutsideParentheses(part, " ");
  if (!(color && COLOR_FUNCTION.test(color) && positions.every((position) => /^-?[\d.]+%$/.test(position)))) return null;
  if (positions.length === 0) return [{ color, at: null }];
  return positions.map((position) => ({ color, at: Number.parseFloat(position) / 100 }));
}

/** Where a lone linear gradient places its colors; null when the image is anything else or measures its stops in lengths. */
function gradientLine(image: string): GradientLine | null {
  const layers = splitOutsideParentheses(image, ",");
  if (layers.length !== 1 || !image.startsWith("linear-gradient(")) return null;
  const [prelude, ...rest] = splitOutsideParentheses(insideFunction(image), ",");
  const angle = gradientAngle(prelude ?? "");
  const written: WrittenStop[] = [];
  for (const part of angle === null ? [prelude ?? "", ...rest] : rest) {
    const stops = colorStops(part);
    if (!stops) return null;
    written.push(...stops);
  }
  return { angle: angle ?? 180, stops: spreadStops(written) };
}

/** A picture's own pixels are unknown, so an image that loads one names no color. */
export function imagePaint(image: string): ImagePaint {
  if (image.includes("url(")) return { colors: [], line: null };
  return { colors: colorsIn(image), line: gradientLine(image) };
}
