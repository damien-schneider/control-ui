"use client";

import type { ComponentProps, CSSProperties, KeyboardEvent, ReactElement, ReactNode, RefObject } from "react";
import {
  Children,
  cloneElement,
  createContext,
  Fragment,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ChatRole } from "@/components/control-ui/hooks/use-chat-message";
import type { ThreadRailKnobStyle } from "@/components/control-ui/knob-contracts/thread-rail-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import type { SkinIconProps } from "@/components/control-ui/skin";
import { useSkinIcon } from "@/components/control-ui/skin-provider";

export type ThreadRailProps = ComponentProps<"nav"> & { style?: CSSProperties & ThreadRailKnobStyle };

export type ThreadRailItemProps = Omit<ComponentProps<"div">, "style"> & {
  from?: ChatRole;
  inView?: boolean;
  active?: boolean;
  style?: CSSProperties & ThreadRailKnobStyle;
};

// thread-rail.css owns fisheye, visibility, slide, and enter/exit. React keeps only current turn index
// and one measured height, because no stable CSS interpolates one intrinsic size to another.

// plain effect on server so measuring never warns during SSR
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type RailContextValue = {
  current: number;
  count: number;
  activate: (index: number) => void;
  layerId: (index: number, part: "title" | "summary") => string;
  summaries: readonly boolean[];
  lines: RefObject<Array<HTMLButtonElement | null>>;
};
const RailContext = createContext<RailContextValue | null>(null);

function useRail() {
  const context = useContext(RailContext);
  if (!context) throw new Error("ThreadRailItem must be rendered inside <ThreadRail>.");
  return context;
}

type ItemContextValue = { index: number; inView: boolean; active: boolean };
const ItemContext = createContext<ItemContextValue | null>(null);

function useItem() {
  const context = useContext(ItemContext);
  if (!context) throw new Error("ThreadRail compound parts must be rendered inside <ThreadRailItem>.");
  return context;
}

const LayerContext = createContext<number | null>(null);

/** Children as written, with the contents of fragments in place: a turn may map to `<>…</>`. */
function flattenChildren(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child) || child.type !== Fragment) return [child];
    return flattenChildren(child.props.children).map((nested) =>
      isValidElement(nested) ? cloneElement(nested, { key: `${child.key}${nested.key}` }) : nested,
    );
  });
}

function containsSummary(node: ReactNode): boolean {
  return Children.toArray(node).some(
    (child) =>
      isValidElement<{ children?: ReactNode }>(child) && (child.type === ThreadRailSummary || containsSummary(child.props.children)),
  );
}

export function ThreadRail({
  className,
  children,
  style,
  "aria-label": ariaLabel = "Conversation timeline",
  ref,
  ...props
}: ThreadRailProps) {
  const groupRef = useMergedRefs(keepRingOnKeyboardFocus, ref);
  const [hovered, setHovered] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const activeLayerRef = useRef<HTMLDivElement>(null);
  const [cardHeight, setCardHeight] = useState<number>();
  const baseId = useId();
  const lines = useRef<Array<HTMLButtonElement | null>>([]);

  const items = flattenChildren(children).filter((child): child is ReactElement<ThreadRailItemProps & { index?: number }> =>
    isValidElement(child),
  );
  const popovers = items.map((item) => {
    const popover = flattenChildren(item.props.children).find((child) => isValidElement(child) && child.type === ThreadRailPopover);
    return isValidElement<ThreadRailPopoverProps>(popover) ? popover.props : undefined;
  });
  // A thread that shrinks (an edit or regenerate drops later turns) must not strand the roving tab stop on a missing line.
  const current = Math.min(hovered, Math.max(items.length - 1, 0));
  const {
    children: _activeChildren,
    className: popoverClassName,
    style: popoverStyle,
    ref: popoverRef,
    ...popoverProps
  } = popovers[current] ?? {};
  const summaries = popovers.map((popover) => containsSummary(popover?.children));

  // `transition: height` needs explicit border-box height; offsetHeight ignores cross-fade scale, and offset/client delta re-adds borders whatever skin
  useIsomorphicLayoutEffect(() => {
    const card = cardRef.current;
    const activeLayer = activeLayerRef.current;
    if (!card || !activeLayer) return;
    const measure = () => setCardHeight(activeLayer.offsetHeight + card.offsetHeight - card.clientHeight);
    measure();
    // The active layer's own content also changes (a streaming summary, another thread's turns) without the index moving.
    const observer = new ResizeObserver(measure);
    observer.observe(activeLayer);
    return () => observer.disconnect();
  }, [current]);

  // fallback for browsers without anchor positioning; anchor path ignores it
  const railStyle: CSSProperties & Record<"--_thread-rail-active-index", number> = {
    ...style,
    "--_thread-rail-active-index": current,
  };

  return (
    <RailContext.Provider
      value={{
        current,
        count: items.length,
        activate: setHovered,
        layerId: (index, part) => `${baseId}-${index}-${part}`,
        summaries,
        lines,
      }}
    >
      <nav
        ref={groupRef}
        data-control-ui="thread-rail"
        data-control-family="thread-rail"
        data-slot="root"
        aria-label={ariaLabel}
        style={railStyle}
        // widest fisheye tick gets — fixed column stops card drifting as ticks resize
        className={cn("cui-thread-rail flex flex-col", className)}
        {...props}
      >
        {items.map((item, index) => cloneElement(item, { index }))}

        {/* Visual preview only: each line takes its name and description from its layer by id. */}
        <div
          {...popoverProps}
          ref={useMergedRefs(cardRef, popoverRef)}
          aria-hidden="true"
          data-control-ui="thread-rail"
          data-control-family="thread-rail"
          data-slot="popover"
          data-surface="floating"
          style={{ ...popoverStyle, height: cardHeight }}
          className={cn("cui-thread-rail pointer-events-none z-(--z-sticky) w-72 overflow-hidden", popoverClassName)}
        >
          {items.map((item, index) => (
            <LayerContext.Provider key={item.key ?? index} value={index}>
              <div
                data-control-ui="thread-rail"
                data-control-family="thread-rail"
                className="cui-thread-rail"
                data-slot="popover-layer"
                ref={index === current ? activeLayerRef : undefined}
                data-active={index === current ? "true" : undefined}
              >
                {popovers[index]?.children ?? null}
              </div>
            </LayerContext.Provider>
          ))}
        </div>
      </nav>
    </RailContext.Provider>
  );
}

export function ThreadRailItem({
  from = "user",
  inView = false,
  active = false,
  index = -1,
  className,
  children,
  ...props
}: ThreadRailItemProps & { index?: number }) {
  const rail = useRail();
  const isInView = inView || active;

  return (
    <ItemContext.Provider value={{ index, inView: isInView, active }}>
      <div
        data-control-ui="thread-rail"
        data-control-family="thread-rail"
        data-slot="item"
        data-from={from}
        data-in-view={isInView ? "true" : undefined}
        data-active={active ? "true" : undefined}
        // driven by state, not :hover, so card's anchor survives pointer leaving
        data-rail-current={index === rail.current ? "true" : undefined}
        // tiles rows with no gap, so :hover travels tick to tick without ever losing anchor
        className={cn("cui-thread-rail relative flex items-center", className)}
        {...props}
      >
        {children}
      </div>
    </ItemContext.Provider>
  );
}

export type ThreadRailLineProps = Omit<ComponentProps<"button">, "style"> & {
  style?: CSSProperties & ThreadRailKnobStyle;
};

function rovingTarget(key: string, index: number, count: number): number | undefined {
  const last = count - 1;
  const targets: Record<string, number> = { ArrowDown: Math.min(index + 1, last), ArrowUp: Math.max(index - 1, 0), Home: 0, End: last };
  return targets[key];
}

export function ThreadRailLine({
  className,
  onKeyDown,
  onMouseEnter,
  onFocus,
  ref,
  "aria-label": ariaLabel,
  ...props
}: ThreadRailLineProps) {
  const { index, active } = useItem();
  const rail = useRail();
  const { lines } = rail;
  const lineRef = useRef<HTMLButtonElement>(null);

  useIsomorphicLayoutEffect(() => {
    const registered = lines.current;
    registered[index] = lineRef.current;
    return () => {
      registered[index] = null;
    };
  }, [index, lines]);

  return (
    <button
      ref={useMergedRefs(lineRef, ref)}
      data-control-ui="thread-rail"
      data-control-family="thread-rail"
      data-slot="line"
      type="button"
      tabIndex={index === rail.current ? 0 : -1}
      aria-current={active ? "location" : undefined}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel === undefined ? rail.layerId(index, "title") : undefined}
      aria-describedby={rail.summaries[index] ? rail.layerId(index, "summary") : undefined}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        rail.activate(index);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        rail.activate(index);
      }}
      onKeyDown={(event: KeyboardEvent<HTMLButtonElement>) => {
        onKeyDown?.(event);
        const target = event.defaultPrevented ? undefined : rovingTarget(event.key, index, rail.count);
        if (target === undefined) return;
        event.preventDefault();
        rail.lines.current[target]?.focus();
      }}
      className={cn("cui-thread-rail relative block cursor-pointer", className)}
      {...props}
    />
  );
}

export type ThreadRailPopoverProps = Omit<ComponentProps<"div">, "style"> & {
  children?: ReactNode;
  style?: CSSProperties & ThreadRailKnobStyle;
};

/** Read by `ThreadRail`, which draws one shared card and gives it the current item's popover props and content. */
export function ThreadRailPopover(_props: ThreadRailPopoverProps) {
  return null;
}

function useLayerId(part: "title" | "summary") {
  const rail = useRail();
  const layer = useContext(LayerContext);
  return layer === null ? undefined : rail.layerId(layer, part);
}

export type ThreadRailTitleProps = Omit<ComponentProps<"div">, "style"> & {
  style?: CSSProperties & ThreadRailKnobStyle;
};

export function ThreadRailTitle({ className, ...props }: ThreadRailTitleProps) {
  const id = useLayerId("title");
  return (
    <div
      id={id}
      data-control-ui="thread-rail"
      data-control-family="thread-rail"
      data-slot="title"
      className={cn("cui-thread-rail line-clamp-2 text-pretty", className)}
      {...props}
    />
  );
}
export type ThreadRailSummaryProps = Omit<ComponentProps<"p">, "style"> & {
  style?: CSSProperties & ThreadRailKnobStyle;
};

export function ThreadRailSummary({ className, ...props }: ThreadRailSummaryProps) {
  const id = useLayerId("summary");
  return (
    <p
      id={id}
      data-control-ui="thread-rail"
      data-control-family="thread-rail"
      data-slot="summary"
      className={cn("cui-thread-rail line-clamp-3 text-pretty", className)}
      {...props}
    />
  );
}

export type ThreadRailFooterProps = Omit<ComponentProps<"div">, "style"> & {
  style?: CSSProperties & ThreadRailKnobStyle;
};

export function ThreadRailFooter({ className, ...props }: ThreadRailFooterProps) {
  return (
    <div
      data-control-ui="thread-rail"
      data-control-family="thread-rail"
      data-slot="footer"
      className={cn("cui-thread-rail flex flex-wrap items-center", className)}
      {...props}
    />
  );
}

export type ThreadRailFileProps = Omit<ComponentProps<"span">, "style"> & {
  style?: CSSProperties & ThreadRailKnobStyle;
};

export function ThreadRailFile({ className, children, ...props }: ThreadRailFileProps) {
  return (
    <span
      data-control-ui="thread-rail"
      data-control-family="thread-rail"
      data-slot="file"
      className={cn("cui-thread-rail inline-flex max-w-[180px] items-center truncate", className)}
      {...props}
    >
      {Children.map(children, (child) =>
        typeof child === "string" || typeof child === "number" ? <span className="min-w-0 truncate">{child}</span> : child,
      )}
    </span>
  );
}

export type ThreadRailFileIconProps = Omit<ComponentProps<"span">, "style"> & {
  style?: CSSProperties & ThreadRailKnobStyle;
};

function ThreadRailDocumentIcon(props: SkinIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 1.5h5L13 5.5V14a.5.5 0 0 1-.5.5h-8A.5.5 0 0 1 4 14V2a.5.5 0 0 1 .5-.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M9 1.5V5.5h4" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

export function ThreadRailFileIcon({ className, children, ...props }: ThreadRailFileIconProps) {
  const FileGlyph = useSkinIcon("file", ThreadRailDocumentIcon);
  return (
    <span
      data-control-ui="thread-rail"
      data-control-family="thread-rail"
      data-slot="file-icon"
      className={cn("cui-thread-rail inline-flex shrink-0 items-center justify-center", className)}
      aria-hidden
      {...props}
    >
      {children ?? <FileGlyph className="size-3" role="presentation" />}
    </span>
  );
}
export type ThreadRailMoreProps = Omit<ComponentProps<"span">, "style"> & {
  style?: CSSProperties & ThreadRailKnobStyle;
};

export function ThreadRailMore({ className, ...props }: ThreadRailMoreProps) {
  return (
    <span
      data-control-ui="thread-rail"
      data-control-family="thread-rail"
      data-slot="more"
      className={cn("cui-thread-rail", className)}
      {...props}
    />
  );
}
