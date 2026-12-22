import type { ChartPositionScaleOptions } from "@tanstack/charts";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scalePoint } from "@tanstack/charts/scales/point";
import { type ChartColor, chartSeriesColor } from "@/components/control-ui/ui/chart-colors";

export type ChartFill = "gradient" | "hatched" | "solid";

export type ChartXValue = string | number | Date;

export type ChartXKey<TDatum> = { [K in keyof TDatum]-?: TDatum[K] extends ChartXValue ? K : never }[keyof TDatum] & keyof TDatum & string;

export type ChartValueKey<TDatum> = {
  [K in keyof TDatum]-?: TDatum[K] extends number | null | undefined ? K : never;
}[keyof TDatum] &
  keyof TDatum &
  string;

export type ChartDatumColor<TDatum> = ChartColor | ((datum: TDatum) => ChartColor);

export type ChartSeries<TDatum, TColor extends ChartDatumColor<TDatum> = ChartColor> = {
  key: ChartValueKey<TDatum>;
  label?: string;
  color?: TColor;
  fill?: ChartFill;
  dashed?: boolean;
};

export type ChartBarSeries<TDatum> = ChartSeries<TDatum, ChartDatumColor<TDatum>>;

export type ResolvedChartSeries<TDatum, TColor extends ChartDatumColor<TDatum> = ChartColor> = Required<ChartSeries<TDatum, TColor>>;

export type ChartSeriesRow<TDatum = unknown> = {
  id: string;
  x: ChartXValue;
  value: number | null;
  series: string;
  seriesKey: string;
  color: ChartColor;
  fill: ChartFill;
  datum: TDatum;
};

export function resolveChartSeries<TDatum, TColor extends ChartDatumColor<TDatum> = ChartColor>(
  series: readonly ChartSeries<TDatum, TColor>[],
  fill: ChartFill = "gradient",
): ResolvedChartSeries<TDatum, TColor | ChartColor>[] {
  return series.map((entry, index) => ({
    key: entry.key,
    label: entry.label ?? entry.key,
    color: entry.color ?? chartSeriesColor(index),
    fill: entry.fill ?? fill,
    dashed: entry.dashed ?? false,
  }));
}

export function isChartXValue(value: unknown): value is ChartXValue {
  if (typeof value === "string") return true;
  return Number.isFinite(value instanceof Date ? value.getTime() : value);
}

export function chartXKey(value: ChartXValue): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

export function chartSeriesRows<TDatum>(
  data: readonly TDatum[],
  x: ChartXKey<TDatum>,
  series: readonly ResolvedChartSeries<TDatum, ChartDatumColor<TDatum>>[],
): ChartSeriesRow<TDatum>[] {
  const seenIds = new Map<string, number>();
  return series.flatMap((entry) =>
    data.flatMap((datum) => {
      const xValue: unknown = datum[x];
      if (!isChartXValue(xValue)) return [];
      const value: unknown = datum[entry.key];
      return {
        id: chartOccurrenceKey(seenIds, `${entry.key}:${chartXKey(xValue)}`),
        x: xValue,
        value: typeof value === "number" && Number.isFinite(value) ? value : null,
        series: entry.label,
        seriesKey: entry.key,
        color: typeof entry.color === "function" ? entry.color(datum) : entry.color,
        fill: entry.fill,
        datum,
      };
    }),
  );
}

export function chartOccurrenceKey(seen: Map<string, number>, label: string): string {
  const occurrence = (seen.get(label) ?? 0) + 1;
  seen.set(label, occurrence);
  return occurrence === 1 ? label : `${label}#${occurrence}`;
}

export type ChartFormatters = {
  x: (value: ChartXValue) => string;
  value: (value: number) => string;
  tick: (value: number) => string;
  percent: (value: number) => string;
};

export function chartFormatters(locale: Intl.LocalesArgument = "en-US"): ChartFormatters {
  const plainNumber = new Intl.NumberFormat(locale);
  const compactNumber = new Intl.NumberFormat(locale, { notation: "compact" });
  const percentNumber = new Intl.NumberFormat(locale, { style: "percent" });
  const shortDay = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" });
  return {
    x: (value) => {
      if (value instanceof Date) return shortDay.format(value);
      if (typeof value === "number") return plainNumber.format(value);
      return value;
    },
    value: (value) => plainNumber.format(value),
    tick: (value) => compactNumber.format(value),
    percent: (value) => percentNumber.format(value),
  };
}

export function chartXScale(
  rows: readonly { x: ChartXValue }[],
  kind: "point" | "band",
  override?: Partial<ChartPositionScaleOptions>,
): ChartPositionScaleOptions {
  if (override?.scale) return { ...override, scale: override.scale };
  const first = rows[0]?.x;
  if (first instanceof Date) {
    throw new Error("Chart presets need an xScale for Date x values, for example { scale: scaleUtc } from d3-scale.");
  }
  if (typeof first === "number") return { scale: scaleLinear, nice: true, ...override };
  return { scale: kind === "band" ? () => scaleBand().padding(0.3) : scalePoint, ...override };
}
