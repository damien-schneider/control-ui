"use client";

import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode, RefObject } from "react";
import { createContext, useContext, useRef, useState } from "react";
import type { InlineCitationKnobStyle } from "@/components/control-ui/knob-contracts/inline-citation-knobs";
import { cn, stateClassName } from "@/components/control-ui/lib/cn";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { SourceFavicon, sourceHostname } from "@/components/control-ui/source-badge";
import { Button } from "@/components/control-ui/ui/button";
import { LiveStatus } from "@/components/control-ui/ui/live-status";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/control-ui/ui/popover";

export type SourceReference = {
  href: string;
  title?: string;
  description?: string;
  quote?: string;
  faviconSrc?: string | false;
};

type InlineCitationStyleProps<Props, Style> = Omit<Props, "style"> & {
  style?: CSSProperties & Style;
};

type SlideDirection = "left" | "right";

type EnteringSlide = { direction: SlideDirection; previousHeight?: number };

type ExitingSlide = { id: number; direction: SlideDirection; source: SourceReference };

type InlineCitationContextValue = {
  currentIndex: number;
  currentSource?: SourceReference;
  entering: EnteringSlide | null;
  exiting: ExitingSlide | null;
  endExit: (id: number) => void;
  hasNext: boolean;
  hasPrevious: boolean;
  next: () => void;
  previous: () => void;
  sourceRef: RefObject<HTMLElement | null>;
  sources: readonly SourceReference[];
  announcement: string;
};

export type CitationLabelTemplates = {
  emptyLabel?: string;
  viewSourcesLabel?: (count: number) => string;
  positionLabel?: (position: number, count: number) => string;
};

const defaultViewSourcesLabel = (count: number) => (count === 1 ? "view 1 source" : `view ${count} sources`);
const defaultPositionLabel = (position: number, count: number) => `Source ${position} of ${count}`;

export function citationLabel(sources: readonly SourceReference[], emptyLabel = "No sources") {
  const firstSource = sources[0];
  if (!firstSource) return emptyLabel;
  const additional = sources.length - 1;
  return `${sourceHostname(firstSource.href)}${additional > 0 ? ` +${additional}` : ""}`;
}
const InlineCitationContext = createContext<InlineCitationContextValue | null>(null);

function useInlineCitation() {
  const context = useContext(InlineCitationContext);
  if (!context) throw new Error("InlineCitation parts must be rendered inside <InlineCitation>.");
  return context;
}

type PopoverRootProps = ComponentProps<typeof Popover>;

export type InlineCitationProps = ComponentProps<"span"> & {
  sources: readonly SourceReference[];
  open?: PopoverRootProps["open"];
  defaultOpen?: PopoverRootProps["defaultOpen"];
  onOpenChange?: PopoverRootProps["onOpenChange"];
  positionLabel?: CitationLabelTemplates["positionLabel"];
} & { style?: CSSProperties & InlineCitationKnobStyle };

// No anchor positioning = no hold animation = nothing ever unmounts clone.
function supportsCrossSlide() {
  return typeof CSS !== "undefined" && CSS.supports("(anchor-name: --aui-slide-panel) and (anchor-scope: --aui-slide-panel)");
}

export function InlineCitation({
  sources,
  open,
  defaultOpen,
  onOpenChange,
  positionLabel = defaultPositionLabel,
  className,
  children,
  ...props
}: InlineCitationProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [entering, setEntering] = useState<EnteringSlide | null>(null);
  const [exiting, setExiting] = useState<ExitingSlide | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const sourceRef = useRef<HTMLElement | null>(null);
  const exitCount = useRef(0);
  const clearEntering = useRef(0);
  const lastIndex = Math.max(0, sources.length - 1);
  const currentIndex = Math.min(selectedIndex, lastIndex);
  const currentSource = sources[currentIndex];
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < lastIndex;

  // no primitive owns this swap, so lifecycle attributes theme.css keys on are stamped by hand
  // height is measured pre-commit — last frame on which old box still exists
  const move = (step: 1 | -1) => {
    const nextIndex = Math.min(Math.max(currentIndex + step, 0), lastIndex);
    if (nextIndex === currentIndex) return;
    const direction: SlideDirection = step > 0 ? "right" : "left";
    const leaving = sources[currentIndex];

    setSelectedIndex(nextIndex);
    setAnnouncement(positionLabel(nextIndex + 1, sources.length));
    setEntering({ direction, previousHeight: sourceRef.current?.getBoundingClientRect().height });
    if (leaving && supportsCrossSlide()) {
      exitCount.current += 1;
      setExiting({ id: exitCount.current, direction, source: leaving });
    }

    cancelAnimationFrame(clearEntering.current);
    clearEntering.current = requestAnimationFrame(() => {
      clearEntering.current = requestAnimationFrame(() => setEntering(null));
    });
  };

  const handleOpenChange: NonNullable<PopoverRootProps["onOpenChange"]> = (...args) => {
    const [nextOpen] = args;
    // content unmounts on close, so slide caught mid-flight would resume on next open
    if (!nextOpen) {
      setEntering(null);
      setExiting(null);
      setAnnouncement("");
    }
    onOpenChange?.(...args);
  };

  const context = {
    announcement,
    currentIndex,
    currentSource,
    entering,
    exiting,
    endExit: (id: number) => setExiting((current) => (current?.id === id ? null : current)),
    hasNext,
    hasPrevious,
    next: () => move(1),
    previous: () => move(-1),
    sourceRef,
    sources,
  } satisfies InlineCitationContextValue;

  return (
    <InlineCitationContext.Provider value={context}>
      <span
        data-control-ui="inline-citation"
        data-control-family="inline-citation"
        data-slot="root"
        {...props}
        className={cn("cui-inline-citation not-prose inline-flex align-baseline", className)}
      >
        <Popover open={open} defaultOpen={defaultOpen} onOpenChange={handleOpenChange}>
          {children ?? (
            <>
              <InlineCitationTrigger />
              <InlineCitationContent />
            </>
          )}
        </Popover>
      </span>
    </InlineCitationContext.Provider>
  );
}

export type InlineCitationTriggerProps = InlineCitationStyleProps<ComponentProps<typeof PopoverTrigger>, InlineCitationKnobStyle> &
  Pick<CitationLabelTemplates, "emptyLabel" | "viewSourcesLabel">;

export function InlineCitationTrigger({
  "aria-label": ariaLabel,
  emptyLabel,
  viewSourcesLabel = defaultViewSourcesLabel,
  className,
  children,
  disabled,
  render,
  ...props
}: InlineCitationTriggerProps) {
  const { sources } = useInlineCitation();
  const firstSource = sources[0];
  const sourcesLabel = citationLabel(sources, emptyLabel);
  const accessibleLabel = firstSource ? `${sourcesLabel}, ${viewSourcesLabel(sources.length)}` : sourcesLabel;

  return (
    <PopoverTrigger
      render={render ?? <button type="button" />}
      aria-label={ariaLabel ?? accessibleLabel}
      {...props}
      disabled={disabled || !firstSource}
      data-control-ui="inline-citation"
      data-control-family="inline-citation"
      data-slot="trigger"
      className={stateClassName("cui-inline-citation inline-flex items-center align-baseline", className)}
    >
      {children ?? (
        <>
          <InlineCitationFavicons />
          <InlineCitationLabel emptyLabel={emptyLabel} />
        </>
      )}
    </PopoverTrigger>
  );
}

export type InlineCitationFaviconsProps = InlineCitationStyleProps<ComponentProps<"span">, InlineCitationKnobStyle> & {
  limit?: number;
};

export function InlineCitationFavicons({ limit = 3, className, ...props }: InlineCitationFaviconsProps) {
  const { sources } = useInlineCitation();
  return (
    <span
      aria-hidden="true"
      data-control-ui="inline-citation"
      data-control-family="inline-citation"
      data-slot="favicons"
      {...props}
      className={cn("cui-inline-citation flex shrink-0", className)}
    >
      {sources.slice(0, limit).map((source, index) => (
        <SourceFavicon
          // biome-ignore lint/suspicious/noArrayIndexKey: the same page can be cited twice, so the href alone is not a unique key.
          key={`${index}:${source.href}`}
          data-control-ui="inline-citation"
          data-slot="favicon"
          href={source.href}
          faviconSrc={source.faviconSrc}
        />
      ))}
    </span>
  );
}

export type InlineCitationLabelProps = ComponentProps<"span"> &
  Pick<CitationLabelTemplates, "emptyLabel"> & { style?: CSSProperties & InlineCitationKnobStyle };

export function InlineCitationLabel({ emptyLabel, className, children, ...props }: InlineCitationLabelProps) {
  const { sources } = useInlineCitation();
  const label = citationLabel(sources, emptyLabel);
  return (
    <span
      data-control-ui="inline-citation"
      data-control-family="inline-citation"
      data-slot="label"
      title={children === undefined ? label : undefined}
      {...props}
      className={cn("cui-inline-citation min-w-0 truncate", className)}
    >
      {children ?? label}
    </span>
  );
}

export type InlineCitationContentProps = ComponentProps<typeof PopoverContent>;

export function InlineCitationContent({ className, children, align = "start", padding = "none", ...props }: InlineCitationContentProps) {
  return (
    <PopoverContent
      aria-label="Sources"
      align={align}
      padding={padding}
      {...props}
      data-control-ui="inline-citation"
      data-slot="content"
      data-slide="scope"
      // only the inline axis clips (sliding panels); the block axis keeps the popup's own scroll so a long quote stays reachable
      className={stateClassName("w-[min(24rem,calc(100vw-2rem))] overflow-x-hidden", className)}
    >
      {children ?? (
        <>
          <InlineCitationNavigation />
          <InlineCitationSource />
        </>
      )}
    </PopoverContent>
  );
}

export type InlineCitationNavigationProps = InlineCitationStyleProps<ComponentProps<"div">, InlineCitationKnobStyle>;

export function InlineCitationNavigation({ className, children, ...props }: InlineCitationNavigationProps) {
  return (
    <div
      data-control-ui="inline-citation"
      data-control-family="inline-citation"
      data-slot="navigation"
      {...props}
      className={cn("cui-inline-citation flex items-center", className)}
    >
      {children ?? (
        <>
          <InlineCitationPrevious />
          <InlineCitationNext />
          <InlineCitationPosition />
        </>
      )}
    </div>
  );
}

export type InlineCitationPreviousProps = Omit<ComponentProps<typeof Button>, "children"> & {
  children?: ReactNode;
};

export function InlineCitationPrevious({ className, children, disabled, onClick, ...props }: InlineCitationPreviousProps) {
  const ArrowLeftGlyph = useSkinIcon("arrowLeft", ArrowLeft);
  const { hasPrevious, previous } = useInlineCitation();
  return (
    <Button
      aria-label="Previous source"
      size="xs"
      variant="quiet"
      iconOnly
      focusableWhenDisabled
      {...props}
      disabled={disabled || !hasPrevious}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) previous();
      }}
      data-control-ui="inline-citation"
      data-slot="previous"
      className={className}
    >
      {children ?? <ArrowLeftGlyph aria-hidden="true" data-icon-dir="inline" />}
    </Button>
  );
}

export type InlineCitationNextProps = Omit<ComponentProps<typeof Button>, "children"> & {
  children?: ReactNode;
};

export function InlineCitationNext({ className, children, disabled, onClick, ...props }: InlineCitationNextProps) {
  const ArrowRightGlyph = useSkinIcon("arrowRight", ArrowRight);
  const { hasNext, next } = useInlineCitation();
  return (
    <Button
      aria-label="Next source"
      size="xs"
      variant="quiet"
      iconOnly
      focusableWhenDisabled
      {...props}
      disabled={disabled || !hasNext}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) next();
      }}
      data-control-ui="inline-citation"
      data-slot="next"
      className={className}
    >
      {children ?? <ArrowRightGlyph aria-hidden="true" data-icon-dir="inline" />}
    </Button>
  );
}

export type InlineCitationPositionProps = InlineCitationStyleProps<ComponentProps<"span">, InlineCitationKnobStyle>;

export function InlineCitationPosition({ className, children, ...props }: InlineCitationPositionProps) {
  const { announcement, currentIndex, sources } = useInlineCitation();
  return (
    <>
      <span
        data-control-ui="inline-citation"
        data-control-family="inline-citation"
        data-slot="position"
        {...props}
        className={cn("cui-inline-citation", className)}
      >
        {children ?? `${sources.length === 0 ? 0 : currentIndex + 1}/${sources.length}`}
      </span>
      <LiveStatus message={announcement} />
    </>
  );
}

export type InlineCitationSourceProps = Omit<ComponentProps<"article">, "style"> & {
  source?: SourceReference;
  style?: CSSProperties & InlineCitationKnobStyle;
};

type SourcePanelStyle = CSSProperties & {
  "--aui-slide-prev-height"?: string;
};

function markSlideViewport(panel: HTMLElement | null) {
  panel?.parentElement?.toggleAttribute("data-slide-viewport", true);
}

function InlineCitationSourceDetails({ source }: { source: SourceReference }) {
  const hostname = sourceHostname(source.href);
  const ExternalLinkGlyph = useSkinIcon("externalLink", ExternalLink);

  return (
    <>
      <div
        data-control-ui="inline-citation"
        data-control-family="inline-citation"
        data-slot="source-header"
        className="cui-inline-citation flex items-center"
      >
        <SourceFavicon data-control-ui="inline-citation" data-slot="source-favicon" href={source.href} faviconSrc={source.faviconSrc} />
        <span
          data-control-ui="inline-citation"
          data-control-family="inline-citation"
          data-slot="source-hostname"
          className="cui-inline-citation min-w-0 truncate"
        >
          {hostname}
        </span>
      </div>
      <a
        data-control-ui="inline-citation"
        data-control-family="inline-citation"
        data-slot="source-title"
        href={source.href}
        target="_blank"
        rel="noreferrer noopener"
        className="cui-inline-citation group/source-title flex min-w-0 items-start"
      >
        <span className="min-w-0 flex-1 wrap-anywhere">{source.title ?? hostname}</span>
        <ExternalLinkGlyph
          data-control-ui="inline-citation"
          data-control-family="inline-citation"
          data-slot="source-external-icon"
          aria-hidden="true"
          className="cui-inline-citation shrink-0"
        />
      </a>
      {source.description ? (
        <p
          data-control-ui="inline-citation"
          data-control-family="inline-citation"
          data-slot="source-description"
          className="cui-inline-citation line-clamp-3"
        >
          {source.description}
        </p>
      ) : null}
      {source.quote ? (
        <blockquote
          data-control-ui="inline-citation"
          data-control-family="inline-citation"
          className="cui-inline-citation"
          data-slot="source-quote"
        >
          “{source.quote}”
        </blockquote>
      ) : null}
    </>
  );
}

export function InlineCitationSource({ source: sourceProp, className, children, style, ref, ...props }: InlineCitationSourceProps) {
  const { currentIndex, currentSource, entering, exiting, endExit, sourceRef } = useInlineCitation();
  const panelRef = useMergedRefs(sourceRef, markSlideViewport, ref);
  const source = sourceProp ?? currentSource;
  // custom children read CURRENT source, so cloning them would send incoming content out instead of outgoing one
  const slides = !sourceProp && !children;
  const panelClassName = cn("grid grid-cols-1", className);
  const sourceStyle = style;
  const enteringStyle: SourcePanelStyle | undefined =
    slides && entering?.previousHeight ? { "--aui-slide-prev-height": `${entering.previousHeight}px`, ...sourceStyle } : sourceStyle;

  if (!source) return null;

  return (
    <>
      <article
        // remounted per source: starting translate must be element's FIRST value, or transition eases into it instead of jumping there
        key={`source-${currentIndex}`}
        data-control-ui="inline-citation"
        data-control-family="inline-citation"
        data-slot="source"
        data-slide="panel"
        data-activation-direction={slides ? entering?.direction : undefined}
        data-starting-style={slides && entering ? "" : undefined}
        {...props}
        ref={panelRef}
        style={enteringStyle}
        className={cn("cui-inline-citation", panelClassName)}
      >
        {children ?? <InlineCitationSourceDetails source={source} />}
      </article>
      {slides && exiting ? (
        <article
          key={`exit-${exiting.id}`}
          aria-hidden="true"
          inert
          data-control-ui="inline-citation"
          data-control-family="inline-citation"
          data-slot="source"
          data-slide="panel"
          data-ending-style=""
          data-activation-direction={exiting.direction}
          onAnimationEnd={() => endExit(exiting.id)}
          style={sourceStyle}
          className={cn("cui-inline-citation", panelClassName)}
        >
          <InlineCitationSourceDetails source={exiting.source} />
        </article>
      ) : null}
    </>
  );
}
