"use client";

import { useRender } from "@base-ui/react/use-render";
import { PanelLeftIcon } from "lucide-react";
import type { ComponentProps, CSSProperties, MouseEvent, Ref } from "react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { RenderProp } from "@/components/control-ui/control-props";
import type { SidebarKnobStyle } from "@/components/control-ui/knob-contracts/sidebar-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import type { SidebarLayout } from "@/components/control-ui/skin";
import { useSkin, useSkinIcon } from "@/components/control-ui/skin-provider";

import { Button } from "@/components/control-ui/ui/button";
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/control-ui/ui/drawer";
import { ScrollArea, type ScrollAreaProps } from "@/components/control-ui/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/control-ui/ui/sheet";
import {
  SidebarIconRailContext,
  type SidebarStyle,
  SidebarSurfaceContext,
  useSidebar,
  useSidebarElements,
  useSidebarIconOnly,
  useSidebarSurface,
} from "@/components/control-ui/ui/sidebar-provider";
import { SidebarResizeRail, type SidebarResizeRailProps } from "@/components/control-ui/ui/sidebar-resize-rail";

// biome-ignore lint/performance/noBarrelFile: Preserve the sidebar install-facing API.
export {
  SidebarGroup,
  SidebarGroupContent,
  type SidebarGroupContentProps,
  SidebarGroupLabel,
  type SidebarGroupLabelProps,
  type SidebarGroupProps,
  SidebarMenu,
  SidebarMenuAction,
  type SidebarMenuActionProps,
  SidebarMenuBadge,
  type SidebarMenuBadgeProps,
  SidebarMenuButton,
  type SidebarMenuButtonProps,
  type SidebarMenuButtonSize,
  type SidebarMenuButtonVariant,
  type SidebarMenuIconTone,
  SidebarMenuItem,
  type SidebarMenuItemProps,
  type SidebarMenuProps,
  SidebarMenuSub,
  type SidebarMenuSubProps,
  type SidebarSelectionIndicator,
  sidebarMenuButtonSizes,
  sidebarMenuButtonVariants,
  sidebarMenuIconTones,
} from "@/components/control-ui/ui/sidebar-menu";
export {
  SidebarMobileNav,
  SidebarMobileNavItem,
  type SidebarMobileNavProps,
  SidebarMobileTrigger,
  type SidebarMobileTriggerProps,
} from "@/components/control-ui/ui/sidebar-mobile";
export {
  type SidebarLabels,
  type SidebarLayoutMode,
  SidebarProvider,
  type SidebarProviderProps,
  type SidebarStyle,
  useSidebar,
} from "@/components/control-ui/ui/sidebar-provider";

export type SidebarRailProps =
  | (SidebarResizeRailProps & { resizable?: true })
  | (Omit<ComponentProps<"button">, "style"> & { resizable: false; style?: CSSProperties & SidebarKnobStyle });

export type SidebarInsetProps = Omit<ComponentProps<"main">, "style" | "id"> & {
  render?: RenderProp<ComponentProps<"main">>;
  style?: CSSProperties & SidebarKnobStyle;
};

type SidebarSurfaceStyle = CSSProperties & SidebarKnobStyle;

export type SidebarIconRailLayer = "sidebar" | "raised";
export type SidebarPanelLayer = "sidebar" | "raised" | "content";

export type SidebarIconRailProps = Omit<ComponentProps<"div">, "style"> & { layer?: SidebarIconRailLayer; style?: SidebarSurfaceStyle };
export type SidebarPanelProps = Omit<ComponentProps<"div">, "style"> & { layer?: SidebarPanelLayer; style?: SidebarSurfaceStyle };

export type SidebarTriggerProps = ComponentProps<typeof Button> & { label?: string };
export type SidebarHeaderProps = ComponentProps<"div"> & { divider?: boolean; style?: CSSProperties & SidebarKnobStyle };
export type SidebarFooterProps = ComponentProps<"div"> & { style?: CSSProperties & SidebarKnobStyle };
export type SidebarContentProps = ScrollAreaProps;

const SIDEBAR_WIDTH_MOBILE = "18rem";
export type SidebarProps = Omit<ComponentProps<"div">, "style"> & {
  side?: "left" | "right";
  variant?: SidebarLayout;
  collapsible?: "offcanvas" | "icon" | "none";
  mobileVariant?: "sheet" | "drawer";
  /** Names the desktop landmark and titles the mobile sheet or drawer. */
  label?: string;
  closeLabel?: string;
  style?: SidebarSurfaceStyle;
};

export function Sidebar({ side = "left", collapsible = "offcanvas", label, closeLabel, ...props }: SidebarProps) {
  const { labels } = useSidebar();
  const [railContainer, setRailContainer] = useState<HTMLDivElement | null>(null);
  const movingPartsRef = useRef(new Set<HTMLElement>());
  return (
    <SidebarSurfaceContext.Provider value={{ side, collapsible, railContainer, movingPartsRef }}>
      <SidebarSurface
        {...props}
        label={label ?? labels.navigation}
        closeLabel={closeLabel ?? labels.close}
        railContainerRef={setRailContainer}
      />
    </SidebarSurfaceContext.Provider>
  );
}

function SidebarSurface({
  variant,
  mobileVariant = "sheet",
  label,
  closeLabel,
  ref,
  className,
  children,
  style,
  railContainerRef,
  ...props
}: SidebarProps & { railContainerRef: Ref<HTMLDivElement> }) {
  const { side, collapsible, movingPartsRef } = useSidebarSurface();
  const { offcanvasRef } = useSidebarElements();
  const skin = useSkin();
  const { isMobile, state, layout, sidebarId } = useSidebar();
  const resolvedVariant = variant ?? skin.sidebarLayout ?? "sidebar";
  const padded = resolvedVariant === "floating" || resolvedVariant === "inset";
  const landmark = layout === "contained" ? undefined : ({ role: "complementary", "aria-label": label } as const);
  const collapsedMode = state === "collapsed" ? collapsible : "";

  function registerMovingPart(part: HTMLDivElement) {
    movingPartsRef.current.add(part);
    return () => {
      movingPartsRef.current.delete(part);
    };
  }

  const container = useRender({
    defaultTagName: "div",
    ref: [ref ?? null, registerMovingPart, collapsible === "offcanvas" ? offcanvasRef : null],
    props: {
      id: sidebarId,
      ...landmark,
      ...props,
      "data-control-ui": "sidebar",
      "data-control-family": "sidebar",
      "data-slot": "container",
      tabIndex: -1,
      className: cn(
        "cui-sidebar",
        layout === "contained" ? "absolute h-full" : "fixed h-svh",
        "inset-y-0 z-(--z-raised) hidden w-(--sidebar-width) sidebar:flex",
        side === "left" ? "start-0" : "end-0",
        padded
          ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
          : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
        className,
      ),
      children: (
        <>
          <div
            ref={registerMovingPart}
            data-control-ui="sidebar"
            data-control-family="sidebar"
            data-slot="inner"
            className="cui-sidebar flex w-full"
            inert={collapsedMode === "offcanvas"}
          >
            {children}
          </div>
          <div ref={railContainerRef} className="contents" />
        </>
      ),
    },
  });

  if (isMobile && (collapsible !== "none" || mobileVariant === "drawer")) {
    return (
      <SidebarMobileSurface
        {...props}
        ref={ref}
        mobileVariant={mobileVariant}
        label={label}
        closeLabel={closeLabel}
        variant={resolvedVariant}
        className={className}
        style={style}
      >
        {children}
      </SidebarMobileSurface>
    );
  }

  if (collapsible === "none") {
    return (
      <div
        ref={ref}
        id={sidebarId}
        {...landmark}
        data-control-ui="sidebar"
        data-control-family="sidebar"
        data-slot="root"
        data-surface="panel"
        data-variant={resolvedVariant}
        data-side={side}
        className={cn("cui-sidebar group relative flex h-full w-(--sidebar-width)", className)}
        style={style}
        {...props}
      >
        {children}
        <div ref={railContainerRef} className="contents" />
      </div>
    );
  }

  return (
    <div
      className={cn("cui-sidebar group peer hidden sidebar:block", side === "right" && "order-last")}
      data-control-ui="sidebar"
      data-control-family="sidebar"
      data-slot="root"
      data-surface="panel"
      data-state={state}
      data-collapsible={collapsedMode}
      data-variant={resolvedVariant}
      data-side={side}
      style={style}
    >
      <div
        ref={registerMovingPart}
        data-control-ui="sidebar"
        data-control-family="sidebar"
        data-slot="gap"
        className={cn(
          "cui-sidebar relative w-(--sidebar-width)",
          "group-data-[collapsible=offcanvas]:w-0",
          padded
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
        )}
      />
      {container}
    </div>
  );
}

function SidebarMobileSurface({ mobileVariant, label, closeLabel, variant, ref, className, children, style, ...props }: SidebarProps) {
  const { side } = useSidebarSurface();
  const { openMobile, setOpenMobile, sidebarId } = useSidebar();
  const { activeTriggerRef, triggerRef, insetRef } = useSidebarElements();

  function finalFocus() {
    // A choice in the menu can already have moved focus into the page, as search results do.
    if (insetRef.current?.contains(document.activeElement)) return false;
    const trigger = activeTriggerRef.current ?? triggerRef.current;
    return trigger?.isConnected && trigger.checkVisibility() ? trigger : insetRef.current;
  }

  const mobileContent = (
    <div
      ref={ref}
      id={sidebarId}
      data-control-ui="sidebar"
      data-control-family="sidebar"
      data-slot="root"
      data-surface="panel"
      data-variant={variant}
      data-mobile=""
      data-side={side}
      className={cn("cui-sidebar flex min-h-0 flex-1 flex-col", className)}
      style={style}
      {...props}
    >
      <div data-control-ui="sidebar" data-control-family="sidebar" data-slot="inner" className="cui-sidebar flex min-h-0 flex-1">
        {children}
      </div>
    </div>
  );

  if (mobileVariant === "drawer") {
    return (
      <Drawer open={openMobile} onOpenChange={setOpenMobile}>
        <DrawerContent side="bottom" finalFocus={finalFocus} className="max-h-[85dvh]">
          <DrawerHeader className="sr-only">
            <DrawerTitle>{label}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody padding="none">{mobileContent}</DrawerBody>
          <DrawerFooter>
            <DrawerClose render={<Button variant="surface" size="lg" />}>{closeLabel}</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  }

  const mobileSheetStyle: SidebarStyle = { "--sidebar-width": SIDEBAR_WIDTH_MOBILE, ...style };
  return (
    <Sheet open={openMobile} onOpenChange={setOpenMobile}>
      <SheetContent side={side} finalFocus={finalFocus} className="w-(--sidebar-width) gap-0 p-0" style={mobileSheetStyle}>
        <SheetHeader className="sr-only">
          <SheetTitle>{label}</SheetTitle>
        </SheetHeader>
        {mobileContent}
      </SheetContent>
    </Sheet>
  );
}

export function SidebarTrigger({
  className,
  onClick,
  size = "sm",
  variant = "ghost",
  label,
  children,
  ref,
  ...props
}: SidebarTriggerProps) {
  const PanelLeftGlyph = useSkinIcon("panelLeft", PanelLeftIcon);
  const { toggleSidebar, isMobile, openMobile, open, keyboardShortcut, sidebarId, labels } = useSidebar();
  const { triggerRef, activeTriggerRef, railRef } = useSidebarElements();
  const shortcutKey = keyboardShortcut?.toUpperCase();

  return useRender({
    defaultTagName: "button",
    render: <Button variant={variant} size={size} iconOnly />,
    ref: [ref ?? null, triggerRef],
    props: {
      ...props,
      "data-control-ui": "sidebar",
      "data-slot": "trigger",
      "data-sidebar-trigger": "",
      "aria-expanded": isMobile ? openMobile : open,
      "aria-controls": isMobile && !openMobile ? undefined : sidebarId,
      "aria-keyshortcuts": shortcutKey ? `Meta+${shortcutKey} Control+${shortcutKey}` : undefined,
      className,
      onClick: (event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        activeTriggerRef.current = event.currentTarget;
        toggleSidebar();
        if (isMobile || open) return;
        const trigger = event.currentTarget;
        requestAnimationFrame(() => {
          if (!trigger.checkVisibility()) railRef.current?.focus({ preventScroll: true });
        });
      },
      children: (
        <>
          {children ?? <PanelLeftGlyph className="size-4" data-icon-dir="inline" aria-hidden="true" />}
          <span className="sr-only">{label ?? labels.toggle}</span>
        </>
      ),
    },
  });
}

export function SidebarRail(props: SidebarRailProps) {
  const { isMobile } = useSidebar();
  const { railContainer } = useSidebarSurface();
  if (isMobile || !railContainer) return null;
  if (props.resizable === false) {
    const { resizable, ...toggleProps } = props;
    return createPortal(<SidebarToggleRail {...toggleProps} />, railContainer);
  }
  const { resizable, ...resizeProps } = props;
  return createPortal(<SidebarResizeRail {...resizeProps} />, railContainer);
}

function SidebarToggleRail({
  className,
  ref,
  onClick,
  ...props
}: Omit<ComponentProps<"button">, "style"> & { style?: CSSProperties & SidebarKnobStyle }) {
  const { toggleSidebar, open, labels } = useSidebar();
  const { railRef } = useSidebarElements();
  const label = props["aria-label"] ?? labels.toggle;
  return useRender({
    defaultTagName: "button",
    ref: [ref ?? null, railRef],
    props: {
      ...props,
      type: "button",
      "data-control-ui": "sidebar",
      "data-control-family": "sidebar",
      "data-slot": "rail",
      "aria-label": label,
      "aria-expanded": open,
      tabIndex: -1,
      onClick: (event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) toggleSidebar();
      },
      title: props.title ?? label,
      className: cn(
        "cui-sidebar absolute inset-y-0 z-(--z-sticky) hidden -translate-x-1/2 rtl:translate-x-1/2 group-data-[side=left]:-end-4 group-data-[side=right]:start-0 sidebar:flex",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0",
        className,
      ),
    },
  });
}

export function SidebarInset({ className, render, ref, ...props }: SidebarInsetProps) {
  const { layout, contentId } = useSidebar();
  const { insetRef } = useSidebarElements();
  return useRender({
    defaultTagName: layout === "contained" ? "div" : "main",
    render,
    ref: [ref ?? null, insetRef],
    props: {
      tabIndex: -1,
      ...props,
      id: contentId,
      "data-control-ui": "sidebar",
      "data-control-family": "sidebar",
      "data-slot": "inset",
      className: cn("cui-sidebar relative flex min-h-0 min-w-0 w-full flex-1 flex-col", className),
    },
  });
}

export function SidebarHeader({ className, divider = false, ...props }: SidebarHeaderProps) {
  return (
    <div
      data-control-ui="sidebar"
      data-control-family="sidebar"
      data-slot="header"
      data-divider={divider ? "" : undefined}
      className={cn("cui-sidebar flex flex-col", className)}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: SidebarFooterProps) {
  return (
    <div
      data-control-ui="sidebar"
      data-control-family="sidebar"
      data-slot="footer"
      className={cn("cui-sidebar flex flex-col", className)}
      {...props}
    />
  );
}

export function SidebarIconRail({ layer = "sidebar", className, ...props }: SidebarIconRailProps) {
  return (
    <SidebarIconRailContext.Provider value={true}>
      <div
        data-control-ui="sidebar"
        data-control-family="sidebar"
        data-slot="icon-rail"
        data-layer={layer}
        data-collapsible="icon"
        className={cn("cui-sidebar group flex min-h-0 flex-col", className)}
        {...props}
      />
    </SidebarIconRailContext.Provider>
  );
}

export function SidebarPanel({ layer = "sidebar", className, ...props }: SidebarPanelProps) {
  const { isMobile, state } = useSidebar();
  const { collapsible } = useSidebarSurface();
  return (
    <div
      data-control-ui="sidebar"
      data-control-family="sidebar"
      data-slot="panel"
      data-layer={layer}
      inert={!isMobile && state === "collapsed" && collapsible === "icon"}
      className={cn("cui-sidebar flex min-h-0 min-w-0 flex-col", className)}
      {...props}
    />
  );
}

export function SidebarContent({ className, viewportClassName, children, ...props }: SidebarContentProps) {
  const iconOnly = useSidebarIconOnly();
  return (
    <ScrollArea
      className={cn("min-h-0 flex-1 group-data-[collapsible=icon]:overflow-hidden", className)}
      lockAxis="x"
      scrollbarGutter={iconOnly ? "auto" : undefined}
      viewportClassName={cn("data-has-overflow-y:overscroll-y-contain", viewportClassName)}
      {...props}
    >
      <div data-control-ui="sidebar" data-control-family="sidebar" data-slot="content-stack" className="cui-sidebar flex flex-col">
        {children}
      </div>
    </ScrollArea>
  );
}
