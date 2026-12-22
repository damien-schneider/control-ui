"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { XIcon } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import {
  Children,
  createContext,
  Fragment,
  isValidElement,
  useContext,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import type { ControlledChoice, RenderProp } from "@/components/control-ui/control-props";
import type { ControlSize } from "@/components/control-ui/control-variants";
import type { TabsKnobStyle } from "@/components/control-ui/knob-contracts/tabs-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { keepRingOnKeyboardFocus } from "@/components/control-ui/lib/keyboard-focus-ring";
import { mergeRefs, useMergedRefs } from "@/components/control-ui/lib/merge-refs";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";

export type TabsProps<TValue extends string = string> = Omit<ComponentProps<"div">, "defaultValue" | "onChange"> &
  ControlledChoice<TValue> & { orientation?: "horizontal" | "vertical"; style?: CSSProperties & TabsKnobStyle };

export type TabsListVariant = "default" | "browser";

export type TabsListProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & TabsKnobStyle } & {
  size?: ControlSize;
  variant?: TabsListVariant;
  activateOnFocus?: boolean;
  loopFocus?: boolean;
  /**
   * Scrolls the list along its own axis instead of overflowing when the tabs do not fit. Where scroll-driven animations
   * are supported, the edges that still hide tabs fade out over `--cui-tabs-scroll-fade-size`.
   */
  scrollable?: boolean;
};

export type TabsTabProps = Omit<Omit<ComponentProps<"button">, "value">, "style"> & { style?: CSSProperties & TabsKnobStyle } & {
  value: string;
  render?: RenderProp<ComponentProps<"button">, { active: boolean; disabled: boolean }>;
  nativeButton?: boolean;
  /** Adds a pointer close button; the focused tab also closes with Delete or Backspace. */
  onClose?: () => void;
  closeLabel?: string;
};

export type TabsPanelProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & TabsKnobStyle } & {
  value: string;
  keepMounted?: boolean;
};

export type TabsSurfaceProps = Omit<ComponentProps<"div">, "style"> & { style?: CSSProperties & TabsKnobStyle } & {
  /** Turned off, the surface is a plain wrapper. The panels stay mounted either way. */
  framed?: boolean;
};

export function TabsSurface({ framed = true, className, ...props }: TabsSurfaceProps) {
  if (!framed) return <div className={className} {...props} />;
  return (
    <div
      data-control-ui="tabs"
      data-control-family="tabs"
      data-slot="surface"
      data-surface="panel"
      className={cn("cui-tabs", className)}
      {...props}
    />
  );
}

type RegisterTabsPanel = (value: string, node: HTMLDivElement | null) => (() => void) | undefined;

type ActiveTabsPanel = { value: string; node: HTMLDivElement; height: number };

type TabsContextValue = {
  registerPanel: RegisterTabsPanel;
  registerTab: (node: HTMLElement | null) => (() => void) | undefined;
  exitingValue: string | null;
  tabElements: Set<HTMLElement>;
};

function refreshTabsPanelHeight(panel: ActiveTabsPanel) {
  if (panel.node.inert || panel.node.hidden) return;
  panel.height = panel.node.getBoundingClientRect().height;
}

function setTabsPanelsStarting(panels: HTMLDivElement[], starting: boolean) {
  for (const panel of panels) panel.toggleAttribute("data-slide-starting", starting);
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) throw new Error("Tabs parts must be rendered inside <Tabs>.");
  return context;
}

export function Tabs<TValue extends string = string>({ className, onValueChange, children, ref, ...props }: TabsProps<TValue>) {
  const rootRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => {
    if (!rootRef.current) throw new Error("Tabs root is not mounted.");
    return rootRef.current;
  }, []);
  const activePanelRef = useRef<ActiveTabsPanel | null>(null);
  const startingPanelsRef = useRef<HTMLDivElement[]>([]);
  const previousHeightRef = useRef<string | null>(null);
  const clearPreviousHeightFrame = useRef(0);
  const [exitingValue, setExitingValue] = useState<string | null>(null);
  const [tabElements] = useState(() => new Set<HTMLElement>());
  const [registerTab] = useState(() => (node: HTMLElement | null) => {
    if (!node) return;
    tabElements.add(node);
    return () => {
      tabElements.delete(node);
    };
  });
  const [holdPreviousHeight] = useState(() => (height: string) => {
    const root = rootRef.current;
    if (!root) return;
    previousHeightRef.current = height;
    cancelAnimationFrame(clearPreviousHeightFrame.current);
    clearPreviousHeightFrame.current = requestAnimationFrame(() => {
      clearPreviousHeightFrame.current = requestAnimationFrame(() => {
        previousHeightRef.current = null;
        activePanelRef.current?.node.style.removeProperty("--_tabs-prev-height");
        setTabsPanelsStarting(startingPanelsRef.current, false);
        startingPanelsRef.current = [];
      });
    });
  });
  useEffect(() => () => cancelAnimationFrame(clearPreviousHeightFrame.current), []);
  const [registerPanel] = useState<RegisterTabsPanel>(() => (value: string, node: HTMLDivElement | null) => {
    const panelCanBeMeasured = node && !node.inert && !node.hidden;
    if (!panelCanBeMeasured) return;
    const previousPanel = activePanelRef.current;
    const root = rootRef.current;
    const switchingPanels = root && previousPanel && previousPanel.value !== value;
    if (switchingPanels) {
      setTabsPanelsStarting(startingPanelsRef.current, false);
      startingPanelsRef.current = [previousPanel.node, node];
      setTabsPanelsStarting(startingPanelsRef.current, true);
      const previousHeight = previousHeightRef.current || `${previousPanel.height}px`;
      node.style.setProperty("--_tabs-prev-height", previousHeight);
      holdPreviousHeight(previousHeight);
      setExitingValue(previousPanel.value);
    }
    activePanelRef.current = { value, node, height: node.getBoundingClientRect().height };
    if (switchingPanels) {
      const { offsetTop, offsetLeft, offsetWidth, offsetHeight } = node;
      previousPanel.node.style.setProperty("--_tabs-panel-top", `${offsetTop}px`);
      previousPanel.node.style.setProperty("--_tabs-panel-left", `${offsetLeft}px`);
      previousPanel.node.style.setProperty("--_tabs-panel-width", `${offsetWidth}px`);
      previousPanel.node.style.setProperty("--_tabs-panel-height", `${offsetHeight}px`);
    }
    return () => {
      const currentPanel = activePanelRef.current;
      if (currentPanel && currentPanel.node === node) refreshTabsPanelHeight(currentPanel);
    };
  });

  const handleValueChange = (value: TValue) => {
    const activePanel = activePanelRef.current;
    if (activePanel) {
      refreshTabsPanelHeight(activePanel);
      holdPreviousHeight(`${activePanel.height}px`);
      setExitingValue(activePanel.value);
    }
    onValueChange?.(value);
  };

  return (
    <TabsContext.Provider value={{ registerPanel, registerTab, exitingValue, tabElements }}>
      <TabsPrimitive.Root
        data-control-ui="tabs"
        data-control-family="tabs"
        data-slot="root"
        data-slide="scope"
        className={cn("cui-tabs", className)}
        onValueChange={handleValueChange}
        {...props}
        ref={rootRef}
      >
        {children}
      </TabsPrimitive.Root>
    </TabsContext.Provider>
  );
}

function countTabs(children: ReactNode): number {
  return Children.toArray(children).reduce<number>((count, child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return count;
    if (child.type === TabsTab) return count + 1;
    if (child.type === Fragment) return count + countTabs(child.props.children);
    return count;
  }, 0);
}

/** The indicator measures the active tab as it renders, so it has to render once more after a new layout reaches the page. */
function useAppliedLayout(layout: string) {
  const [appliedLayout, setAppliedLayout] = useState(layout);
  useLayoutEffect(() => setAppliedLayout(layout), [layout]);
  return appliedLayout;
}

export function TabsList({ size = "sm", variant = "default", scrollable, className, children, ref, ...props }: TabsListProps) {
  const groupRef = useMergedRefs(keepRingOnKeyboardFocus, ref);
  const isSingle = countTabs(children) === 1;
  const appliedLayout = useAppliedLayout(`${variant} ${size}`);

  return (
    <TabsPrimitive.List
      ref={groupRef}
      data-control-ui="tabs"
      data-control-family="tabs"
      data-slot="list"
      data-size={size}
      data-variant={variant}
      data-single={isSingle ? "true" : undefined}
      data-scrollable={scrollable ? "true" : undefined}
      className={cn("cui-tabs", variant === "browser" && "gap-0 p-0 px-(--_tabs-browser-inset) pt-(--cui-tabs-list-padding)", className)}
      {...props}
    >
      {children}
      {isSingle ? null : (
        <TabsPrimitive.Indicator
          key={appliedLayout}
          data-control-ui="tabs"
          data-control-family="tabs"
          data-slot="indicator"
          className={cn(
            "cui-tabs",
            variant === "browser"
              ? "top-auto bottom-0 left-(--_tabs-browser-indicator-x) z-0 h-(--cui-tabs-trigger-height) w-(--_tabs-browser-indicator-width) transform-none"
              : undefined,
          )}
        />
      )}
    </TabsPrimitive.List>
  );
}

export function TabsTab({ className, onClose, closeLabel = "Close tab", onKeyDown, ref, ...props }: TabsTabProps) {
  const CloseGlyph = useSkinIcon("close", XIcon);
  const tabs = useContext(TabsContext);
  const tabRef = useMergedRefs<HTMLElement>(tabs?.registerTab, ref);
  const tab = (
    <TabsPrimitive.Tab
      ref={tabRef}
      data-control-ui="tabs"
      data-control-family="tabs"
      data-slot="tab"
      data-closable={onClose ? "true" : undefined}
      aria-keyshortcuts={onClose ? "Delete" : undefined}
      className={cn("cui-tabs", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!onClose || event.defaultPrevented || (event.key !== "Delete" && event.key !== "Backspace")) return;
        flushSync(onClose);
        [...(tabs?.tabElements ?? [])].find((element) => element.getAttribute("aria-selected") === "true")?.focus();
      }}
      {...props}
    />
  );
  if (!onClose) return tab;

  return (
    <span data-control-ui="tabs" data-control-family="tabs" data-slot="tab-frame" className="cui-tabs relative inline-flex items-center">
      {tab}
      {/* a tablist may only own tabs, so the button stays pointer-only and Delete closes from the keyboard */}
      <Button
        variant="ghost"
        size="xs"
        iconOnly
        aria-hidden
        tabIndex={-1}
        aria-label={closeLabel}
        data-tabs-close="true"
        className="absolute z-10"
        onClick={onClose}
      >
        <CloseGlyph />
      </Button>
    </span>
  );
}

export function TabsPanel({ className, value, ref, ...props }: TabsPanelProps) {
  const { registerPanel, exitingValue } = useTabsContext();
  // Attaching again on every render is what tells the root that this panel became the visible one.
  const panelRef = mergeRefs<HTMLDivElement>((node) => {
    node?.parentElement?.toggleAttribute("data-slide-viewport", true);
    return registerPanel(value, node);
  }, ref);

  return (
    <TabsPrimitive.Panel
      ref={panelRef}
      value={value}
      data-control-ui="tabs"
      data-control-family="tabs"
      data-slot="panel"
      data-slide="panel"
      data-slide-exiting={exitingValue === value ? "" : undefined}
      className={cn(
        "cui-tabs data-[hidden]:hidden [&[hidden]]:hidden [&[inert]:not([data-slide=panel][data-slide-exiting][data-ending-style])]:hidden [&[inert][data-ending-style]]:m-0",
        "not-supports-[anchor-name:--aui-slide-panel]:[&[inert]]:hidden not-supports-[anchor-scope:--aui-slide-panel]:[&[inert]]:hidden",
        className,
      )}
      {...props}
    />
  );
}
