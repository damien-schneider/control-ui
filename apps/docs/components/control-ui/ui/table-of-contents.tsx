"use client";

import type { ComponentProps, CSSProperties, ReactNode, RefObject } from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { TableOfContentsKnobStyle } from "@/components/control-ui/knob-contracts/table-of-contents-knobs";
import { cn } from "@/components/control-ui/lib/cn";

export type TocItem = {
  href: string;
  label: string;
  level?: number;
  children?: TocItem[];
};

export const tableOfContentsVariants = ["range", "progress"] as const;

export type TableOfContentsVariant = (typeof tableOfContentsVariants)[number];

export type TableOfContentsProps = Omit<Omit<ComponentProps<"nav">, "children">, "style"> & {
  style?: CSSProperties & TableOfContentsKnobStyle;
} & {
  items: TocItem[];
  label?: string;
  variant?: TableOfContentsVariant;
  indicator?: ReactNode;
};

function fragmentOf(href: string) {
  return href.slice(href.indexOf("#") + 1);
}

function decodeFragment(fragment: string) {
  try {
    return decodeURIComponent(fragment);
  } catch {
    return fragment;
  }
}

// Browsers look a fragment up as written first, then decoded: "#caf%C3%A9" reaches both id="caf%C3%A9" and id="café".
function findSection(fragment: string) {
  return document.getElementById(fragment) ?? document.getElementById(decodeFragment(fragment));
}

function getScrollContainer(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node) {
    if (/(auto|scroll|overlay)/.test(getComputedStyle(node).overflowY)) return node;
    node = node.parentElement;
  }
  return null;
}

function sectionBeingRead(elements: HTMLElement[], bandTop: number): string[] {
  const passed = elements.findLast((el) => el.getBoundingClientRect().top < bandTop);
  return passed ? [passed.id] : [];
}

export function useVisibleSections(ids: string[], knobSourceRef: RefObject<HTMLElement | null>): string[] {
  const [visibleState, setVisibleState] = useState<{ idsKey: string; visibleIds: string[] }>({ idsKey: "", visibleIds: [] });
  const idsKey = ids.join("|");

  useEffect(() => {
    const idList = idsKey ? idsKey.split("|") : [];
    const resolveSections = () => idList.map(findSection).filter((el): el is HTMLElement => el !== null);

    const track = (elements: HTMLElement[], onMoved: () => void) => {
      const firstElement = elements[0];
      if (!firstElement) return;
      const knobSource = knobSourceRef.current;
      const scrollInset = knobSource ? readLengthKnob(getComputedStyle(knobSource), "--cui-table-of-contents-scroll-inset") : 0;

      const order = new Map(elements.map((el, index) => [el.id, index]));
      const visible = new Set<string>();
      const root = getScrollContainer(firstElement);
      let publishedKey: string | null = null;

      const publish = () => {
        const visibleIds =
          visible.size > 0
            ? [...visible].sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0))
            : sectionBeingRead(elements, (root?.getBoundingClientRect().top ?? 0) + scrollInset);
        const key = visibleIds.join("|");
        if (key === publishedKey) return;
        publishedKey = key;
        setVisibleState({ idsKey, visibleIds });
      };

      const replaced = () => elements.some((el) => !el.isConnected);
      const scrollsElsewhere = () => getScrollContainer(firstElement) !== root;

      const observer = new IntersectionObserver(
        (entries) => {
          if (replaced() || scrollsElsewhere()) {
            onMoved();
            return;
          }
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target.id);
            else visible.delete(entry.target.id);
          }
          publish();
        },
        { root, rootMargin: `-${scrollInset}px 0px -20% 0px`, threshold: 0 },
      );
      // No target intersects while a section taller than the band is being read, so the observer stays silent.
      const trackSectionBeingRead = () => {
        const nothingVisible = visible.size === 0;
        if (replaced() || (nothingVisible && scrollsElsewhere())) onMoved();
        else if (nothingVisible) publish();
      };

      for (const el of elements) observer.observe(el);
      // Scroll does not bubble: capturing on window covers the page scroller and any nested scroll container.
      window.addEventListener("scroll", trackSectionBeingRead, { passive: true, capture: true });
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", trackSectionBeingRead, { capture: true });
      };
    };

    // Sections can mount after the list, be replaced under it, or change scroll container: streamed or remounted content keeps the same items.
    let sections: HTMLElement[] = [];
    let stopTracking: (() => void) | undefined;
    const lateSections = new MutationObserver(() => {
      const resolved = resolveSections();
      if (resolved.length !== sections.length || resolved.some((el, index) => el !== sections[index])) trackSections();
    });
    const trackSections = () => {
      stopTracking?.();
      sections = resolveSections();
      stopTracking = track(sections, trackSections);
      if (sections.length === idList.length) lateSections.disconnect();
      else lateSections.observe(document.body, { childList: true, subtree: true });
    };

    trackSections();
    return () => {
      lateSections.disconnect();
      stopTracking?.();
    };
  }, [idsKey, knobSourceRef]);

  return visibleState.idsKey === idsKey ? visibleState.visibleIds : [];
}

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function useLocationHash() {
  return useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => "",
  );
}

type TocNode = Omit<TableOfContentsProps["items"][number], "children" | "level"> & {
  depth: number;
  level: number;
  children?: TocNode[];
};

type TocItemStyle = CSSProperties & { "--_toc-depth": number };

type RailStop = { top: number; center: number; bottom: number };

type RailGeometry = { path: string; length: number; stops: Map<string, RailStop> };

type ItemElements = Map<string, HTMLElement>;

type RailPoint = { x: number; y: number };

type TrailStyle = CSSProperties & Record<`--_toc-${string}`, string>;

function collectLevels(items: TableOfContentsProps["items"], fallbackLevel = 2): number[] {
  return items.flatMap((item) => {
    const level = item.level ?? fallbackLevel;
    return [level, ...collectLevels(item.children ?? [], level + 1)];
  });
}

function normalizeItems(items: TableOfContentsProps["items"], baseLevel: number, fallbackLevel = 2, nestingDepth = 0): TocNode[] {
  return items.map((item) => {
    const level = item.level ?? fallbackLevel;
    const depth = Math.max(nestingDepth, Math.max(0, level - baseLevel));
    const nestedItems = item.children;
    const children =
      nestedItems && nestedItems.length > 0 ? normalizeItems(nestedItems, baseLevel, level + 1, nestingDepth + 1) : undefined;

    return {
      ...item,
      level,
      depth,
      children,
    };
  });
}

function flattenItems(items: TocNode[]): TocNode[] {
  return items.flatMap((item) => [item, ...flattenItems(item.children ?? [])]);
}

function findActiveItems(visibleIds: string[], flatItems: TocNode[], targetIds: string[]): TocNode[] {
  const indexes = visibleIds
    .map((id) => targetIds.findIndex((target) => target === id || decodeFragment(target) === id))
    .filter((index) => index >= 0);
  if (indexes.length === 0) return [];
  return flatItems.slice(Math.min(...indexes), Math.max(...indexes) + 1);
}

function readLengthKnob(style: CSSStyleDeclaration, knob: `--cui-table-of-contents-${string}`) {
  return Number.parseFloat(style.getPropertyValue(knob)) || 0;
}

function inDocumentOrder([, a]: [string, HTMLElement], [, b]: [string, HTMLElement]) {
  return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

function measureRail(track: HTMLElement, itemElements: ItemElements): RailGeometry {
  const style = getComputedStyle(track);
  const indentSize = readLengthKnob(style, "--cui-table-of-contents-item-indent-size");
  const strokeInset =
    Math.max(readLengthKnob(style, "--cui-table-of-contents-rail-size"), readLengthKnob(style, "--cui-table-of-contents-trail-size")) / 2;
  const isRtl = style.direction === "rtl";
  const points: RailPoint[] = [];
  let length = 0;

  const lineTo = (x: number, y: number) => {
    const previous = points.at(-1);
    if (previous) length += Math.hypot(x - previous.x, y - previous.y);
    points.push({ x, y });
    return length;
  };

  const stops = new Map<string, RailStop>();
  for (const [href, item] of [...itemElements].sort(inDocumentOrder)) {
    const inlineOffset = Number(item.dataset.depth) * indentSize + strokeInset;
    const x = isRtl ? track.clientWidth - inlineOffset : inlineOffset;
    const top = item.offsetTop;
    const previous = points.at(-1);
    const topStop = lineTo(previous?.x ?? x, top);
    if (previous && previous.x !== x) lineTo(x, top + Math.min(indentSize, item.offsetHeight / 2));
    stops.set(href, { top: topStop, center: lineTo(x, top + item.offsetHeight / 2), bottom: lineTo(x, top + item.offsetHeight) });
  }

  return { path: points.map(({ x, y }, index) => `${index === 0 ? "M" : "L"}${x} ${y}`).join(""), length, stops };
}

function useRailGeometry(trackRef: RefObject<HTMLElement | null>, itemElements: ItemElements) {
  const [rail, setRail] = useState<RailGeometry | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setRail(measureRail(track, itemElements));
    const resizeObserver = new ResizeObserver(measure);
    const mutationObserver = new MutationObserver(measure);
    resizeObserver.observe(track);
    mutationObserver.observe(track, { subtree: true, childList: true, attributeFilter: ["data-depth"] });
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [trackRef, itemElements]);

  return rail;
}

function trailStyle(rail: RailGeometry, activeItems: TocNode[], variant: TableOfContentsVariant): TrailStyle {
  const firstStop = rail.stops.get(activeItems[0]?.href ?? "");
  const lastStop = rail.stops.get(activeItems.at(-1)?.href ?? "");
  const start = variant === "progress" ? 0 : (firstStop?.top ?? 0);
  const end = variant === "progress" ? (firstStop?.center ?? 0) : (lastStop?.bottom ?? 0);

  return {
    "--_toc-rail-length": `${rail.length}px`,
    "--_toc-trail-start": `${start}px`,
    "--_toc-trail-length": `${Math.max(0, end - start)}px`,
    "--_toc-indicator-distance": `${firstStop?.center ?? 0}px`,
  };
}

export function TableOfContents({ items, ...props }: TableOfContentsProps) {
  if (items.length === 0) return null;
  return <TableOfContentsNav items={items} {...props} />;
}

function TableOfContentsNav({
  items,
  label = "On this page",
  variant = "range",
  indicator,
  className,
  style,
  ...props
}: TableOfContentsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [itemElements] = useState<ItemElements>(() => new Map());
  const baseLevel = Math.min(...collectLevels(items), 2);
  const normalizedItems = normalizeItems(items, baseLevel);
  const flatItems = flattenItems(normalizedItems);
  const targetIds = flatItems.map((item) => fragmentOf(item.href));
  const visibleIds = useVisibleSections(targetIds, trackRef);
  const activeItems = findActiveItems(visibleIds, flatItems, targetIds);
  const activeHrefs = new Set(activeItems.map((item) => item.href));
  const locationFragment = decodeFragment(fragmentOf(useLocationHash()));
  const currentItem = activeItems.find((item) => decodeFragment(fragmentOf(item.href)) === locationFragment) ?? activeItems[0];
  const rail = useRailGeometry(trackRef, itemElements);
  const hasActiveSection = activeItems.length > 0;

  return (
    <nav
      data-control-ui="table-of-contents"
      data-control-family="table-of-contents"
      data-slot="root"
      data-variant={variant}
      aria-label={label}
      className={cn("cui-table-of-contents sticky top-6", className)}
      style={style}
      {...props}
    >
      <p data-control-ui="table-of-contents" data-control-family="table-of-contents" className="cui-table-of-contents" data-slot="label">
        {label}
      </p>
      <div
        ref={trackRef}
        data-control-ui="table-of-contents"
        data-control-family="table-of-contents"
        data-slot="track"
        className="cui-table-of-contents relative"
        style={rail ? trailStyle(rail, activeItems, variant) : undefined}
      >
        {rail && (
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
            <path
              data-control-ui="table-of-contents"
              data-control-family="table-of-contents"
              className="cui-table-of-contents"
              data-slot="rail"
              d={rail.path}
            />
            <path
              data-control-ui="table-of-contents"
              data-control-family="table-of-contents"
              className="cui-table-of-contents"
              data-slot="trail"
              data-visible={hasActiveSection || undefined}
              d={rail.path}
            />
          </svg>
        )}
        <TocList items={normalizedItems} activeHrefs={activeHrefs} currentHref={currentItem?.href} itemElements={itemElements} root />
        {rail && indicator && (
          <span
            aria-hidden
            data-control-ui="table-of-contents"
            data-control-family="table-of-contents"
            data-slot="indicator"
            data-visible={hasActiveSection || undefined}
            className="cui-table-of-contents pointer-events-none absolute top-0 left-0"
            style={{ offsetPath: `path("${rail.path}")` }}
          >
            {indicator}
          </span>
        )}
      </div>
    </nav>
  );
}

function TocList({
  items,
  activeHrefs,
  currentHref,
  itemElements,
  root = false,
}: {
  items: TocNode[];
  activeHrefs: Set<string>;
  currentHref: string | undefined;
  itemElements: ItemElements;
  root?: boolean;
}) {
  return (
    <ul
      data-control-ui="table-of-contents"
      data-control-family="table-of-contents"
      className="cui-table-of-contents"
      data-slot="list"
      data-nested={root ? undefined : "true"}
    >
      {items.map((item) => {
        const isActive = activeHrefs.has(item.href);
        const itemStyle: TocItemStyle = { "--_toc-depth": item.depth };

        return (
          <li key={item.href}>
            <a
              ref={(element) => {
                if (!element) return;
                itemElements.set(item.href, element);
                return () => {
                  itemElements.delete(item.href);
                };
              }}
              data-control-ui="table-of-contents"
              data-control-family="table-of-contents"
              data-slot="item"
              data-active={isActive || undefined}
              data-level={item.level}
              data-depth={item.depth}
              aria-current={item.href === currentHref ? "location" : undefined}
              href={item.href}
              className="cui-table-of-contents block"
              style={itemStyle}
            >
              {item.label}
            </a>
            {item.children && (
              <TocList items={item.children} activeHrefs={activeHrefs} currentHref={currentHref} itemElements={itemElements} />
            )}
          </li>
        );
      })}
    </ul>
  );
}
