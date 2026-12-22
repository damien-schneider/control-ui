"use client";

import { X } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { createContext, useContext, useId, useMemo } from "react";
import type { ContextSegment, ContextSegmentKind } from "@/components/control-ui/context-model";
import type { OpenChangeEventDetails } from "@/components/control-ui/control-props";
import type { ButtonKnobStyle } from "@/components/control-ui/knob-contracts/button-knobs";
import type { ContextKnobStyle } from "@/components/control-ui/knob-contracts/context-knobs";
import type { PopupKnobStyle } from "@/components/control-ui/knob-contracts/popup-knobs";
import { cn, stateClassName } from "@/components/control-ui/lib/cn";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/control-ui/ui/popover";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";
import type { ContextModel } from "./context-model";
import { deriveContextModel } from "./context-model";

/** Counts and share already formatted with the root `locale`; `null` marks a value that does not apply. */
export type ContextUsage = {
  usedTokens: string;
  maxTokens: string | null;
  percentage: string | null;
  overageTokens: string | null;
};

const defaultUsageLabel = ({ usedTokens, maxTokens, percentage, overageTokens }: ContextUsage) =>
  maxTokens === null
    ? `${usedTokens} tokens used; limit unavailable`
    : `${usedTokens} of ${maxTokens} tokens used (${percentage})${overageTokens === null ? "" : `; ${overageTokens} tokens over limit`}`;

const defaultTriggerLabel = (percentage: string | null) => (percentage === null ? "Context unavailable" : `${percentage} context`);

const defaultUsedLabel = (usedTokens: string, percentage: string | null) =>
  percentage === null ? `${usedTokens} tokens used` : `${percentage} used`;

const defaultLimitLabel = (usedTokens: string, maxTokens: string | null) =>
  maxTokens === null ? "Limit unavailable" : `${usedTokens} of ${maxTokens} tokens`;

const defaultTokensLabel = (tokens: string, percentage: string | null) =>
  percentage === null ? `${tokens} tokens` : `${tokens} tokens · ${percentage}`;

const defaultOverageLabel = (tokens: string) => `${tokens} tokens over limit`;

export type ContextProps = Omit<ComponentProps<"div">, "children"> & {
  segments: readonly ContextSegment[];
  maxTokens?: number | null;
  model?: string;
  locale?: Intl.LocalesArgument;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean, eventDetails: OpenChangeEventDetails) => void;
  /** Sentence read with the trigger and as the graph's value text. */
  usageLabel?: (usage: ContextUsage) => string;
  children?: ReactNode;
} & { style?: CSSProperties & ContextKnobStyle };

type ContextStyleProps<Props, Style> = Omit<Props, "style"> & { style?: CSSProperties & Style };

type ContextValue = {
  model: ContextModel;
  modelName: string | undefined;
  numberFormatter: Intl.NumberFormat;
  percentageFormatter: Intl.NumberFormat;
  percentage: string | null;
  usage: string;
};

const ContextValueContext = createContext<ContextValue | null>(null);

function useContextValue(): ContextValue {
  const context = useContext(ContextValueContext);
  if (!context) throw new Error("Context parts must be rendered inside <Context>.");
  return context;
}

export function Context({
  segments,
  maxTokens,
  model: modelName,
  locale,
  open,
  defaultOpen,
  onOpenChange,
  usageLabel = defaultUsageLabel,
  className,
  children,
  ...props
}: ContextProps) {
  const model = deriveContextModel(segments, maxTokens);
  const numberFormatter = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const percentageFormatter = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        style: "percent",
        maximumFractionDigits: 1,
      }),
    [locale],
  );
  const percentage = model.ratio === null ? null : percentageFormatter.format(model.ratio);
  const usage = usageLabel({
    usedTokens: numberFormatter.format(model.usedTokens),
    maxTokens: model.maxTokens === null ? null : numberFormatter.format(model.maxTokens),
    percentage,
    overageTokens: model.overageTokens > 0 ? numberFormatter.format(model.overageTokens) : null,
  });
  const context = { model, modelName, numberFormatter, percentageFormatter, percentage, usage } satisfies ContextValue;

  return (
    <ContextValueContext.Provider value={context}>
      <div
        {...props}
        data-control-ui="context"
        data-control-family="context"
        data-slot="root"
        data-status={model.status}
        className={cn("cui-context inline-flex", className)}
      >
        <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
          {children ?? (
            <>
              <ContextTrigger />
              <ContextContent />
            </>
          )}
        </Popover>
      </div>
    </ContextValueContext.Provider>
  );
}

export type ContextTriggerProps = ContextStyleProps<ComponentProps<typeof Button>, ButtonKnobStyle & ContextKnobStyle> & {
  /** Visible trigger text; receives the formatted share, `null` when the limit is unknown. */
  label?: (percentage: string | null) => string;
};

export function ContextTrigger({
  "aria-describedby": describedBy,
  variant = "surface",
  size = "sm",
  label = defaultTriggerLabel,
  className,
  children,
  ...props
}: ContextTriggerProps) {
  const { model, percentage, usage } = useContextValue();
  const usageId = useId();
  const visualPercentage = Math.min(100, Math.max(0, (model.ratio ?? 0) * 100));

  return (
    <span
      data-control-ui="context"
      data-control-family="context"
      data-slot="trigger"
      data-status={model.status}
      className="cui-context relative inline-flex"
    >
      <Button
        {...props}
        render={<PopoverTrigger />}
        variant={variant}
        size={size}
        aria-describedby={describedBy ? `${usageId} ${describedBy}` : usageId}
        className={cn("group/context after:absolute after:-inset-1.5 after:content-['']", className)}
      >
        {children ?? (
          <>
            <svg
              data-control-ui="context"
              data-control-family="context"
              data-slot="trigger-indicator"
              data-status={model.status}
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="cui-context shrink-0 -rotate-90"
            >
              <circle
                cx="8"
                cy="8"
                r="6.25"
                strokeWidth="1.5"
                data-control-ui="context"
                data-control-family="context"
                className="cui-context"
                data-slot="trigger-track"
                data-status={model.status}
              />
              {visualPercentage > 0 ? (
                <circle
                  cx="8"
                  cy="8"
                  r="6.25"
                  pathLength="100"
                  strokeDasharray={`${visualPercentage} 100`}
                  strokeLinecap="round"
                  strokeWidth="1.5"
                  data-control-ui="context"
                  data-control-family="context"
                  className="cui-context"
                  data-slot="trigger-value"
                  data-status={model.status}
                />
              ) : null}
            </svg>
            <span data-control-ui="context" data-control-family="context" className="cui-context" data-slot="trigger-label">
              {label(percentage)}
            </span>
          </>
        )}
      </Button>
      <span id={usageId} className="sr-only">
        {usage}
      </span>
    </span>
  );
}

export type ContextContentProps = ContextStyleProps<ComponentProps<typeof PopoverContent>, PopupKnobStyle & ContextKnobStyle>;

export function ContextContent({
  "aria-label": ariaLabel,
  side = "top",
  align = "end",
  sideOffset = 8,
  collisionPadding = 16,
  padding = "none",
  className,
  children,
  ...props
}: ContextContentProps) {
  const { modelName } = useContextValue();

  return (
    <PopoverContent
      {...props}
      // default panel carries no title, so popup needs name of its own
      aria-label={ariaLabel ?? (modelName ? `Context window · ${modelName}` : "Context window")}
      side={side}
      align={align}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      padding={padding}
      className={stateClassName("w-[min(28rem,calc(100vw-2rem))] overflow-hidden", className)}
    >
      <div data-control-ui="context" data-control-family="context" data-slot="content" className="cui-context overflow-hidden">
        {children ?? <ContextBody />}
      </div>
    </PopoverContent>
  );
}

export type ContextBodyProps = ComponentProps<"div"> & {
  /** Height past which the body scrolls under the header. */
  maxHeight?: string;
} & { style?: CSSProperties & ContextKnobStyle };

/** The scrolling region of the panel. Without children it holds the summary, graph and legend. */
export function ContextBody({ maxHeight = "min(36rem, calc(100dvh - 8rem))", className, children, ...props }: ContextBodyProps) {
  return (
    <ScrollArea maxHeight={maxHeight} lockAxis="x">
      <div
        {...props}
        data-control-ui="context"
        data-control-family="context"
        data-slot="content-grid"
        className={cn("cui-context grid grid-cols-1", className)}
      >
        {children ?? (
          <>
            <ContextSummary />
            <ContextGraph />
            <ContextLegend />
          </>
        )}
      </div>
    </ScrollArea>
  );
}

export type ContextHeaderProps = ComponentProps<"div"> & { style?: CSSProperties & ContextKnobStyle };

export function ContextHeader({ className, children, ...props }: ContextHeaderProps) {
  return (
    <div
      {...props}
      data-control-ui="context"
      data-control-family="context"
      data-slot="header"
      className={cn("cui-context flex items-start", className)}
    >
      {children ?? (
        <>
          <div className="min-w-0 flex-1">
            <ContextTitle />
            <ContextDescription />
          </div>
          <ContextClose />
        </>
      )}
    </div>
  );
}

export type ContextTitleProps = ContextStyleProps<ComponentProps<typeof PopoverTitle>, ContextKnobStyle>;

export function ContextTitle({ className, children, ...props }: ContextTitleProps) {
  return (
    <PopoverTitle
      {...props}
      data-control-ui="context"
      data-control-family="context"
      data-slot="title"
      className={stateClassName("cui-context", className)}
    >
      {children ?? "Context window"}
    </PopoverTitle>
  );
}

export type ContextDescriptionProps = ContextStyleProps<ComponentProps<typeof PopoverDescription>, ContextKnobStyle>;

export function ContextDescription({ className, children, ...props }: ContextDescriptionProps) {
  const { modelName } = useContextValue();
  return (
    <PopoverDescription
      {...props}
      data-control-ui="context"
      data-control-family="context"
      data-slot="description"
      className={stateClassName("cui-context", className)}
    >
      {children ?? modelName ?? "Token usage by context segment"}
    </PopoverDescription>
  );
}

export type ContextSummaryProps = ContextStyleProps<ComponentProps<"div">, ContextKnobStyle> & {
  /** Receives the formatted used-token count and the formatted share, `null` when the limit is unknown. */
  usedLabel?: (usedTokens: string, percentage: string | null) => string;
  /** Receives the formatted used-token count and the formatted limit, `null` when the limit is unknown. */
  limitLabel?: (usedTokens: string, maxTokens: string | null) => string;
};

export function ContextSummary({
  usedLabel = defaultUsedLabel,
  limitLabel = defaultLimitLabel,
  className,
  children,
  ...props
}: ContextSummaryProps) {
  const { model, numberFormatter, percentage } = useContextValue();
  const usedTokens = numberFormatter.format(model.usedTokens);

  return (
    <div
      {...props}
      data-control-ui="context"
      data-control-family="context"
      data-slot="summary"
      data-status={model.status}
      className={cn("cui-context flex flex-wrap items-baseline justify-between", className)}
    >
      {children ?? (
        <>
          <span>{usedLabel(usedTokens, percentage)}</span>
          <span data-control-ui="context" data-control-family="context" className="cui-context" data-slot="summary-value">
            {limitLabel(usedTokens, model.maxTokens === null ? null : numberFormatter.format(model.maxTokens))}
          </span>
        </>
      )}
    </div>
  );
}

export type ContextGraphProps = ContextStyleProps<Omit<ComponentProps<"svg">, "children">, ContextKnobStyle>;

export function ContextGraph({ "aria-label": ariaLabel = "Context usage", className, ...props }: ContextGraphProps) {
  const { model, usage } = useContextValue();
  const meterProps: ComponentProps<"svg"> =
    model.maxTokens === null
      ? { "aria-hidden": true }
      : {
          role: "meter",
          "aria-label": ariaLabel,
          "aria-valuemin": 0,
          "aria-valuemax": model.maxTokens,
          "aria-valuenow": Math.min(model.usedTokens, model.maxTokens),
          "aria-valuetext": usage,
        };

  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: meterProps names it as a meter (aria-label + aria-valuetext) or hides it when there is no limit.
    <svg
      {...props}
      {...meterProps}
      data-control-ui="context"
      data-control-family="context"
      data-slot="graph"
      data-status={model.status}
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      className={cn("cui-context w-full overflow-hidden", className)}
    >
      <rect
        data-control-ui="context"
        data-control-family="context"
        className="cui-context"
        data-slot="track"
        x="0"
        y="0"
        width="100"
        height="10"
      />
      {model.segments.map((segment) => (
        <rect
          key={segment.segment.id}
          data-control-ui="context"
          data-control-family="context"
          className="cui-context"
          data-slot="segment"
          data-kind={segment.kind}
          x={segment.start}
          y="0"
          width={segment.width}
          height="10"
        />
      ))}
      {model.status === "over-limit" && model.limitPosition !== null ? (
        <>
          <rect
            data-control-ui="context"
            data-control-family="context"
            className="cui-context"
            data-slot="overage"
            x={model.limitPosition}
            y="0"
            width={100 - model.limitPosition}
            height="10"
          />
          <line
            data-control-ui="context"
            data-control-family="context"
            className="cui-context"
            data-slot="limit-marker"
            x1={model.limitPosition}
            x2={model.limitPosition}
            y1="0"
            y2="10"
            vectorEffect="non-scaling-stroke"
          />
        </>
      ) : null}
    </svg>
  );
}

export type ContextLegendItemTone = "available" | "over-limit";

export type ContextLegendItemProps = ContextStyleProps<Omit<ComponentProps<"li">, "children">, ContextKnobStyle> & {
  kind?: ContextSegmentKind;
  /** Marks a row that reports the remaining budget or the overage instead of a segment. */
  tone?: ContextLegendItemTone;
  label: ReactNode;
  description?: ReactNode;
  value?: ReactNode;
};

export function ContextLegendItem({ kind = "other", tone, label, description, value, className, ...props }: ContextLegendItemProps) {
  return (
    <li
      {...props}
      data-control-ui="context"
      data-control-family="context"
      data-slot="legend-item"
      data-kind={kind}
      data-tone={tone}
      className={cn("cui-context grid grid-cols-[minmax(0,1fr)_auto] items-baseline", className)}
    >
      <div className="flex min-w-0 items-start">
        <span
          data-control-ui="context"
          data-control-family="context"
          data-slot="legend-indicator"
          data-kind={kind}
          aria-hidden="true"
          className="cui-context shrink-0"
        />
        <div className="min-w-0 self-baseline">
          <div data-control-ui="context" data-control-family="context" className="cui-context" data-slot="legend-label">
            {label}
          </div>
          {description !== undefined && description !== null ? (
            <div data-control-ui="context" data-control-family="context" className="cui-context" data-slot="legend-description">
              {description}
            </div>
          ) : null}
        </div>
      </div>
      {value !== undefined && value !== null ? (
        <span data-control-ui="context" data-control-family="context" className="cui-context" data-slot="legend-value">
          {value}
        </span>
      ) : null}
    </li>
  );
}

export type ContextLegendProps = ContextStyleProps<ComponentProps<"ul">, ContextKnobStyle> & {
  /** Receives a formatted token count and its formatted share, `null` when the limit is unknown. */
  tokensLabel?: (tokens: string, percentage: string | null) => string;
  overageLabel?: (tokens: string) => string;
  availableLabel?: ReactNode;
  overLimitLabel?: ReactNode;
  unavailableLabel?: ReactNode;
};

export function ContextLegend({
  tokensLabel = defaultTokensLabel,
  overageLabel = defaultOverageLabel,
  availableLabel = "Available",
  overLimitLabel = "Over limit",
  unavailableLabel = "Limit unavailable",
  className,
  children,
  ...props
}: ContextLegendProps) {
  const { model, numberFormatter, percentageFormatter } = useContextValue();

  return (
    <ul
      {...props}
      // biome-ignore lint/a11y/noRedundantRoles: Safari drops list semantics when list-style is none.
      role="list"
      data-control-ui="context"
      data-control-family="context"
      data-slot="legend"
      className={cn("cui-context grid grid-cols-1", className)}
    >
      {children ?? (
        <>
          {model.segments.map((segment) => (
            <ContextLegendItem
              key={segment.segment.id}
              kind={segment.kind}
              label={segment.segment.label}
              description={segment.segment.description}
              value={tokensLabel(
                numberFormatter.format(segment.tokens),
                segment.ratio === null ? null : percentageFormatter.format(segment.ratio),
              )}
            />
          ))}
          {model.status === "normal" && model.remainingTokens !== null ? (
            <ContextLegendItem
              tone="available"
              label={availableLabel}
              value={tokensLabel(
                numberFormatter.format(model.remainingTokens),
                percentageFormatter.format(model.remainingTokens / (model.maxTokens ?? 1)),
              )}
            />
          ) : null}
          {model.status === "over-limit" ? (
            <ContextLegendItem tone="over-limit" label={overLimitLabel} value={overageLabel(numberFormatter.format(model.overageTokens))} />
          ) : null}
          {model.status === "unavailable" ? <ContextLegendItem label={unavailableLabel} /> : null}
        </>
      )}
    </ul>
  );
}

export type ContextCloseProps = ComponentProps<typeof Button>;

export function ContextClose({
  variant = "ghost",
  size = "xs",
  iconOnly = true,
  "aria-label": ariaLabel = "Close context window",
  className,
  children,
  ...props
}: ContextCloseProps) {
  const CloseGlyph = useSkinIcon("close", X);
  return (
    <Button
      {...props}
      render={<PopoverClose />}
      variant={variant}
      size={size}
      iconOnly={iconOnly}
      aria-label={ariaLabel}
      className={cn("ms-auto", className)}
    >
      {children ?? <CloseGlyph aria-hidden="true" />}
    </Button>
  );
}
