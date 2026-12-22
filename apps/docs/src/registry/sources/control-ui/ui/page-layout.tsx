"use client";

import type { ComponentProps, CSSProperties, ReactNode, RefObject } from "react";
import { createContext, useContext, useLayoutEffect, useRef } from "react";
import type { PageLayoutKnobStyle } from "@/components/control-ui/knob-contracts/page-layout-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import type { ControlUiSkin } from "@/components/control-ui/skin";
import { useSkin } from "@/components/control-ui/skin-provider";
import { ScrollArea, type ScrollAreaProps } from "@/components/control-ui/ui/scroll-area";

export const pageWidths = ["prose", "content", "wide", "full"] as const;
export type PageWidth = (typeof pageWidths)[number];

export const pageScrollModes = ["page", "inset", "none"] as const;
export type PageScrollMode = (typeof pageScrollModes)[number];
export type PageScroll = PageScrollMode | "auto";

export const pageHeaderVariants = ["flow", "sticky", "floating"] as const;
export type PageHeaderVariant = (typeof pageHeaderVariants)[number];

export const pageAsideWidths = ["narrow", "wide"] as const;
export type PageAsideWidth = (typeof pageAsideWidths)[number];

type PageStyle = CSSProperties & PageLayoutKnobStyle;

export const PageScrollContext = createContext<PageScrollMode | null>(null);

export function usePageScroll(scroll: PageScroll = "auto"): PageScrollMode {
  const skin = useSkin();
  const inheritedScroll = useContext(PageScrollContext);
  if (scroll !== "auto") return scroll;
  if (inheritedScroll) return inheritedScroll;
  return skin.sidebarLayout === "page" ? "page" : "inset";
}

type ScrollPlace = { top: number; scroll: PageScrollMode; skin: ControlUiSkin };

type Scrollers = { scroll: PageScrollMode; viewport: RefObject<HTMLDivElement | null> };

function scrollerIn({ scroll, viewport }: Scrollers) {
  if (scroll === "page") return document.documentElement;
  return scroll === "inset" ? viewport.current : null;
}

/** Notes the reader's place in the scroller that leaves. Rendered before the content, so it looks while the content still lies in that scroller. */
function LeavingScrollPlace({ place, scroll, viewport }: Scrollers & { place: RefObject<ScrollPlace | null> }) {
  const skin = useSkin();
  useLayoutEffect(
    () => () => {
      const scroller = scrollerIn({ scroll, viewport });
      if (scroller) place.current = { top: scroller.scrollTop, scroll, skin };
    },
    [place, scroll, skin, viewport],
  );
  return null;
}

/** The scroller that arrives resumes the reader's place when the skin changed the mode. Under the same skin it is another page, which opens at its top. */
function useArrivingScrollPlace(place: RefObject<ScrollPlace | null>, { scroll, viewport }: Scrollers) {
  const skin = useSkin();
  useLayoutEffect(() => {
    const left = place.current;
    if (!left || left.scroll === scroll) return;
    const isAnotherPage = left.skin === skin;
    if (isAnotherPage && scroll === "page") return;
    scrollerIn({ scroll, viewport })?.scrollTo({ top: isAnotherPage ? 0 : left.top, behavior: "instant" });
  }, [place, scroll, skin, viewport]);
}

export type PageLayoutProps = Omit<ComponentProps<"div">, "style"> & {
  scroll?: PageScroll;
  width?: PageWidth;
  scrollViewportRef?: ScrollAreaProps["viewportRef"];
  style?: PageStyle;
};

export function PageLayout({ scroll = "auto", width = "prose", scrollViewportRef, children, className, ...props }: PageLayoutProps) {
  const resolvedScroll = usePageScroll(scroll);
  const place = useRef<ScrollPlace | null>(null);
  const viewport = useRef<HTMLDivElement | null>(null);
  const viewportRef = useMergedRefs(viewport, scrollViewportRef);
  useArrivingScrollPlace(place, { scroll: resolvedScroll, viewport });

  return (
    <div
      data-control-ui="page-layout"
      data-control-family="page-layout"
      data-slot="root"
      data-scroll={resolvedScroll}
      data-width={width}
      className={cn(
        "cui-page-layout flex min-w-0 w-full flex-col",
        resolvedScroll === "page" ? "grow" : "min-h-0 flex-1 overflow-hidden",
        className,
      )}
      {...props}
    >
      <LeavingScrollPlace place={place} scroll={resolvedScroll} viewport={viewport} />
      <ScrollArea
        className="min-h-0 flex-1"
        viewportClassName="scroll-smooth motion-reduce:scroll-auto"
        viewportRef={viewportRef}
        lockAxis="x"
        scrolls={resolvedScroll === "inset"}
      >
        {children}
      </ScrollArea>
    </div>
  );
}

export type PageHeaderProps = Omit<ComponentProps<"header">, "style"> & {
  variant?: PageHeaderVariant;
  style?: PageStyle;
};

export function PageHeader({ variant = "flow", className, ...props }: PageHeaderProps) {
  return (
    <header
      data-control-ui="page-layout"
      data-control-family="page-layout"
      data-slot="header"
      data-variant={variant}
      className={cn("cui-page-layout", className)}
      {...props}
    />
  );
}

export type PageTitleProps = Omit<ComponentProps<"h1">, "style"> & { style?: PageStyle };

export function PageTitle({ className, ...props }: PageTitleProps) {
  return (
    <h1
      data-control-ui="page-layout"
      data-control-family="page-layout"
      data-slot="title"
      className={cn("cui-page-layout", className)}
      {...props}
    />
  );
}

export type PageDescriptionProps = Omit<ComponentProps<"p">, "style"> & { style?: PageStyle };

export function PageDescription({ className, ...props }: PageDescriptionProps) {
  return (
    <p
      data-control-ui="page-layout"
      data-control-family="page-layout"
      data-slot="description"
      className={cn("cui-page-layout", className)}
      {...props}
    />
  );
}

export type PageActionsProps = Omit<ComponentProps<"div">, "style"> & { style?: PageStyle };

export function PageActions({ className, ...props }: PageActionsProps) {
  return (
    <div
      data-control-ui="page-layout"
      data-control-family="page-layout"
      data-slot="actions"
      className={cn("cui-page-layout flex items-center gap-2 max-sm:flex-wrap", className)}
      {...props}
    />
  );
}

export type PageBodyProps = Omit<ComponentProps<"div">, "style"> & {
  aside?: ReactNode;
  asideWidth?: PageAsideWidth;
  contentClassName?: string;
  style?: PageStyle;
};

export function PageBody({ aside, asideWidth = "narrow", contentClassName, children, className, ...props }: PageBodyProps) {
  return (
    <div
      data-control-ui="page-layout"
      data-control-family="page-layout"
      data-slot="body"
      data-aside={aside ? "" : undefined}
      data-aside-width={aside ? asideWidth : undefined}
      className={cn("cui-page-layout", className)}
      {...props}
    >
      <div
        data-control-ui="page-layout"
        data-control-family="page-layout"
        data-slot="content"
        className={cn("cui-page-layout min-w-0", contentClassName)}
      >
        {children}
      </div>
      {aside ? (
        <aside data-control-ui="page-layout" data-control-family="page-layout" className="cui-page-layout" data-slot="aside">
          {aside}
        </aside>
      ) : null}
    </div>
  );
}
