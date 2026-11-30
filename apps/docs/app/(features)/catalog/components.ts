import { preview, sourceFile } from "./shared";

const surfaceVariantsFile = sourceFile("Surface variants", "src/registry/sources/control-ui/surface-variants.ts", "surface-variants");
const buttonRecipeFiles = [
  sourceFile("Button recipe — paint + @property knobs", "src/registry/sources/control-ui/recipes/button.css", "recipe-css"),
  sourceFile("Button recipe — interaction states", "src/registry/sources/control-ui/recipes/button-states.css", "recipe-css"),
] as const;
const fieldRecipeFiles = [
  sourceFile("Field recipe — controls + @property knobs", "src/registry/sources/control-ui/recipes/field.css", "recipe-css"),
  sourceFile("Field recipe — descendants", "src/registry/sources/control-ui/recipes/field-parts.css", "recipe-css"),
  sourceFile("Field recipe — select and combobox controls", "src/registry/sources/control-ui/recipes/field-select.css", "recipe-css"),
] as const;
export const popupRecipeFiles = [
  sourceFile("Popup recipe — shared surfaces and items", "src/registry/sources/control-ui/recipes/popup.css", "recipe-css"),
  sourceFile("Popup recipe — component controls", "src/registry/sources/control-ui/recipes/popup-controls.css", "recipe-css"),
  sourceFile("Popup recipe — searchable lists", "src/registry/sources/control-ui/recipes/popup-lists.css", "recipe-css"),
  sourceFile("Popup recipe — surface motion", "src/registry/sources/control-ui/recipes/popup-motion.css", "recipe-css"),
] as const;
const richTooltipRecipeFile = sourceFile(
  "Rich tooltip recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/rich-tooltip.css",
  "recipe-css",
);
const colorPickerRecipeFiles = [
  sourceFile("Color picker recipe — controls", "src/registry/sources/control-ui/recipes/color-picker.css", "recipe-css"),
  sourceFile("Color picker recipe — details", "src/registry/sources/control-ui/recipes/color-picker-details.css", "recipe-css"),
  sourceFile("Color picker recipe — values", "src/registry/sources/control-ui/recipes/color-picker-values.css", "recipe-css"),
] as const;
const cardRecipeFile = sourceFile(
  "Card recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/card.css",
  "recipe-css",
);
const tabsRecipeFiles = [
  sourceFile("Tabs recipe — paint + @property knobs", "src/registry/sources/control-ui/recipes/tabs.css", "recipe-css"),
  sourceFile("Tabs recipe — browser variant", "src/registry/sources/control-ui/recipes/tabs-browser.css", "recipe-css"),
  sourceFile("Tabs recipe — panel motion", "src/registry/sources/control-ui/recipes/tabs-motion.css", "recipe-css"),
] as const;
const choiceRecipeFile = sourceFile(
  "Choice recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/choice.css",
  "recipe-css",
);
const switchRecipeFile = sourceFile(
  "Switch recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/switch.css",
  "recipe-css",
);
const rangeRecipeFile = sourceFile(
  "Range recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/range.css",
  "recipe-css",
);
const sliderRecipeFile = sourceFile(
  "Range recipe — slider parts",
  "src/registry/sources/control-ui/recipes/range-slider.css",
  "recipe-css",
);
const levelMeterRecipeFile = sourceFile(
  "Level meter recipe — zones, peak hold, dB scale + @property knobs",
  "src/registry/sources/control-ui/recipes/range-level-meter.css",
  "recipe-css",
);
const channelStripRecipeFile = sourceFile(
  "Channel strip recipe — mixer grid + @property knobs",
  "src/registry/sources/control-ui/recipes/channel-strip.css",
  "recipe-css",
);
const alertRecipeFile = sourceFile(
  "Alert recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/alert.css",
  "recipe-css",
);
const badgeRecipeFile = sourceFile(
  "Badge recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/badge.css",
  "recipe-css",
);
const emptyRecipeFile = sourceFile(
  "Empty recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/empty.css",
  "recipe-css",
);
const itemRecipeFile = sourceFile(
  "Item recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/item.css",
  "recipe-css",
);
const tableRecipeFile = sourceFile(
  "Table recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/table.css",
  "recipe-css",
);
const skeletonRecipeFile = sourceFile(
  "Skeleton recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/skeleton.css",
  "recipe-css",
);
const toastRecipeFile = sourceFile(
  "Toast recipe — popup-family paint",
  "src/registry/sources/control-ui/recipes/popup-toast.css",
  "recipe-css",
);
const avatarRecipeFile = sourceFile(
  "Avatar recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/avatar.css",
  "recipe-css",
);
const buttonGroupRecipeFile = sourceFile(
  "Button group recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/button-group.css",
  "recipe-css",
);
const collapsibleRecipeFile = sourceFile(
  "Collapsible recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/collapsible.css",
  "recipe-css",
);
const accordionRecipeFile = sourceFile(
  "Accordion recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/accordion.css",
  "recipe-css",
);
const kbdRecipeFile = sourceFile("Kbd recipe — paint + @property knobs", "src/registry/sources/control-ui/recipes/kbd.css", "recipe-css");
const breadcrumbRecipeFile = sourceFile(
  "Breadcrumb recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/breadcrumb.css",
  "recipe-css",
);
const separatorRecipeFile = sourceFile(
  "Separator recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/separator.css",
  "recipe-css",
);
const paginationRecipeFile = sourceFile(
  "Pagination recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/pagination.css",
  "recipe-css",
);
const emojiPickerRecipeFile = sourceFile(
  "Emoji picker recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/emoji-picker.css",
  "recipe-css",
);
const spinnerRecipeFile = sourceFile(
  "Spinner recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/spinner.css",
  "recipe-css",
);
const swapRecipeFile = sourceFile(
  "Swap recipe — enter/exit motion + @property knobs",
  "src/registry/sources/control-ui/recipes/swap.css",
  "recipe-css",
);
const timelineRecipeFile = sourceFile(
  "Timeline recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/timeline.css",
  "recipe-css",
);
const stepperRecipeFile = sourceFile(
  "Stepper recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/stepper.css",
  "recipe-css",
);
const scrollAreaRecipeFile = sourceFile(
  "Scroll area recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/scroll-area.css",
  "recipe-css",
);
const treeRecipeFile = sourceFile(
  "Tree recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/tree.css",
  "recipe-css",
);
const sidebarRecipeFile = sourceFile(
  "Sidebar recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/sidebar.css",
  "recipe-css",
);
const pageLayoutRecipeFile = sourceFile(
  "Page layout recipe — measure + @property knobs",
  "src/registry/sources/control-ui/recipes/page-layout.css",
  "recipe-css",
);
const tableOfContentsRecipeFile = sourceFile(
  "Table of contents recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/table-of-contents.css",
  "recipe-css",
);
const drawerRecipeFile = sourceFile(
  "Drawer recipe — popup-family paint",
  "src/registry/sources/control-ui/recipes/popup-drawer.css",
  "recipe-css",
);
const phoneInputRecipeFile = sourceFile(
  "Phone input recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/phone-input.css",
  "recipe-css",
);
const dropzoneRecipeFile = sourceFile(
  "Dropzone recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/dropzone.css",
  "recipe-css",
);
const toolbarRecipeFile = sourceFile(
  "Toolbar recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/toolbar.css",
  "recipe-css",
);
const dockablePanelRecipeFile = sourceFile(
  "Dockable panel recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/dockable-panel.css",
  "recipe-css",
);
const infiniteCanvasRecipeFile = sourceFile(
  "Infinite canvas recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/infinite-canvas.css",
  "recipe-css",
);
const flowRecipeFile = sourceFile(
  "Flow recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/flow.css",
  "recipe-css",
);
const chartRecipeFile = sourceFile(
  "Chart recipe — paint, motion + @property knobs",
  "src/registry/sources/control-ui/recipes/chart.css",
  "recipe-css",
);
const chartPartsRecipeFile = sourceFile(
  "Chart recipe — legend and tooltip",
  "src/registry/sources/control-ui/recipes/chart-parts.css",
  "recipe-css",
);
const resizeHandleRecipeFile = sourceFile(
  "Resize handle recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/resize-handle.css",
  "recipe-css",
);
const morphingPanelRecipeFile = sourceFile(
  "Morphing panel recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/morphing-panel.css",
  "recipe-css",
);
const resizableRecipeFile = sourceFile(
  "Resizable recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/resizable.css",
  "recipe-css",
);
const calendarRecipeFile = sourceFile(
  "Calendar recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/calendar.css",
  "recipe-css",
);
const gradientEditorRecipeFile = sourceFile(
  "Gradient editor recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/gradient-editor.css",
  "recipe-css",
);
const markdownRecipeFile = sourceFile(
  "Markdown recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/markdown.css",
  "recipe-css",
);
const codeRecipeFile = sourceFile(
  "Code recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/code.css",
  "recipe-css",
);
const codeDiffRecipeFile = sourceFile(
  "Code diff recipe — paint + @property knobs",
  "src/registry/sources/control-ui/recipes/code-diff.css",
  "recipe-css",
);

export const componentEntries = [
  {
    id: "button",
    category: "actions",
    kind: "Component",
    name: "Button",
    summary: "Accessible action button with size, variant, and semantic tone support.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/button",
    paths: {
      registry: {
        target: "components/control-ui/ui/button.tsx",
        example: sourceFile("Button preview", "src/registry/examples/control-ui/primitives/button.tsx", "example"),
        source: sourceFile("Button slot", "src/registry/sources/control-ui/ui/button.tsx", "component"),
        supportFiles: [
          ...buttonRecipeFiles,
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
        ],
        registryKind: "button",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/button").then((mod) => ({ default: mod.PrimitiveButtonExample })),
    ),
  },
  {
    id: "collapsible",
    category: "layout",
    kind: "Component",
    name: "Collapsible",
    summary: "Accessible disclosure primitive with measured open and close motion.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/collapsible",
    paths: {
      registry: {
        target: "components/control-ui/ui/collapsible.tsx",
        example: sourceFile("Collapsible preview", "src/registry/examples/control-ui/primitives/collapsible.tsx", "example"),
        source: sourceFile("Base UI Collapsible slot", "src/registry/sources/control-ui/ui/collapsible.tsx", "component"),
        supportFiles: [collapsibleRecipeFile],
        registryKind: "collapsible",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/collapsible").then((mod) => ({ default: mod.PrimitiveCollapsibleExample })),
    ),
  },
  {
    id: "tabs",
    category: "navigation",
    kind: "Component",
    name: "Tabs",
    summary: "Segmented and browser-style navigation with a stable active indicator.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/tabs",
    paths: {
      registry: {
        target: "components/control-ui/ui/tabs.tsx",
        example: sourceFile("Tabs preview", "src/registry/examples/control-ui/primitives/tabs.tsx", "example"),
        source: sourceFile("Base UI Tabs slot", "src/registry/sources/control-ui/ui/tabs.tsx", "component"),
        supportFiles: [...tabsRecipeFiles],
        registryKind: "tabs",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/tabs").then((mod) => ({ default: mod.PrimitiveTabsExample })),
    ),
  },
  {
    id: "track-highlight",
    category: "effects",
    kind: "Component",
    name: "Track highlight",
    summary:
      "Shared fluid hover, keyboard-focus, and selection highlight for custom lists and groups, with CSS anchors and a measured fallback.",
    paths: {
      registry: {
        target: "components/control-ui/extensions/track-highlight.tsx",
        example: sourceFile("Hover highlight preview", "src/registry/examples/control-ui/primitives/track-highlight.tsx", "example"),
        source: sourceFile("Track highlight", "src/registry/sources/control-ui/extensions/track-highlight.tsx", "component"),
        supportFiles: [
          sourceFile("Anchor animation support", "src/registry/sources/control-ui/extensions/supports-anchor-transitions.ts", "support"),
          sourceFile("Measured positioning", "src/registry/sources/control-ui/extensions/create-track-highlight.ts", "support"),
          sourceFile("Highlight recipe", "src/registry/sources/control-ui/recipes/track-highlight.css", "recipe-css"),
        ],

        registryKind: "track-highlight",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/track-highlight").then((mod) => ({
        default: mod.PrimitiveTrackHighlightExample,
      })),
    ),
    additionalPreviews: [
      {
        id: "selection",
        title: "Sliding selection",
        previewClassName: "min-h-56",
        description:
          'Use a relative, isolated container with data-track="slide", mark its controls with data-track-item, and place TrackHighlight after them. data-active="true" identifies the selection. Hover or keyboard focus previews another item; leaving returns to the selection. Keep hit areas touching for continuous hover: the highlight follows actual targets, without nearest-item detection or gap clicks.',
        source: sourceFile("Selection highlight preview", "src/registry/examples/control-ui/primitives/track-highlight.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/track-highlight").then((mod) => ({
            default: mod.PrimitiveTrackHighlightSelectionExample,
          })),
        ),
      },
    ],
  },
  {
    id: "sidebar",
    category: "layout",
    kind: "Component",
    status: "beta",
    name: "Sidebar",
    summary:
      "Responsive app sidebar with resizing, offcanvas and icon collapse, double sidebar layers, mobile navigation, and nested menus.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/sidebar",
    paths: {
      registry: {
        target: "components/control-ui/ui/sidebar.tsx",
        example: sourceFile("Sidebar preview", "src/registry/examples/control-ui/primitives/sidebar.tsx", "example"),
        source: sourceFile("Sidebar slot", "src/registry/sources/control-ui/ui/sidebar.tsx", "component"),
        supportFiles: [
          sourceFile("Sidebar state", "src/registry/sources/control-ui/ui/sidebar-provider.tsx", "support"),
          sourceFile("Sidebar resizing", "src/registry/sources/control-ui/ui/sidebar-resize-rail.tsx", "support"),
          sourceFile("Sidebar menus", "src/registry/sources/control-ui/ui/sidebar-menu.tsx", "support"),
          sourceFile("Mobile navigation", "src/registry/sources/control-ui/ui/sidebar-mobile.tsx", "support"),
          sourceFile("Mobile hook", "src/registry/hooks/use-mobile.ts", "hook"),
          sourceFile("Sheet slot", "src/registry/sources/control-ui/ui/sheet.tsx", "skin-control"),
          sidebarRecipeFile,
          sourceFile("Sidebar parts recipe", "src/registry/sources/control-ui/recipes/sidebar-parts.css", "recipe-css"),
          sourceFile("Sidebar panes recipe", "src/registry/sources/control-ui/recipes/sidebar-panes.css", "recipe-css"),
          sourceFile("Sidebar menu recipe", "src/registry/sources/control-ui/recipes/sidebar-menu.css", "recipe-css"),
          sourceFile("Sidebar mobile recipe", "src/registry/sources/control-ui/recipes/sidebar-mobile.css", "recipe-css"),
        ],

        registryKind: "sidebar",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarExample })),
    ),
    additionalPreviews: [
      {
        id: "bottom-navigation",
        title: "Mobile bottom navigation",
        previewClassName: "min-h-0",
        description:
          'Below lg, SidebarMobileNav shows four primary destinations and Menu. Define destinations, icons, availability, and active state once, then render the same items with SidebarMenuButton or SidebarMobileNavItem. Sidebar mobileVariant="drawer" reuses the complete navigation in a bottom drawer, including with collapsible="none". Keep at most five visible controls, counting Menu. Desktop navigation stays in the sidebar.',
        source: sourceFile("Shared mobile navigation", "src/registry/examples/control-ui/primitives/sidebar-mobile.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar-mobile").then((mod) => ({
            default: mod.PrimitiveSidebarBottomNavExample,
          })),
        ),
      },
      {
        id: "mobile-floating",
        title: "Floating mobile menu",
        previewClassName: "min-h-0",
        description:
          'Use SidebarMobileNav variant="floating" with SidebarMobileTrigger when a persistent destination bar is not useful. The labelled Menu button opens the same complete navigation. Both presentations share SidebarProvider, support safe areas, reserve content space, and stay inside a layout="contained" preview. Keep the navigation definition and route matching in your application; use render for your router links.',
        source: sourceFile("Floating mobile menu", "src/registry/examples/control-ui/primitives/sidebar-mobile.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar-mobile").then((mod) => ({
            default: mod.PrimitiveSidebarMobileFloatingExample,
          })),
        ),
      },
      {
        id: "resizable",
        title: "Resizable sidebar",
        previewClassName: "min-h-0",
        description:
          "SidebarRail resizes by default: drag it or use the arrow keys. Drag below minWidth to collapse; click or press Enter to toggle. Pass resizable={false} for a rail that only toggles. SidebarProvider accepts defaultWidth or width/onWidthChange in pixels. Keep saved preferences in your application.",
        source: sourceFile("Resizable sidebar", "src/registry/examples/control-ui/primitives/sidebar.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({
            default: mod.PrimitiveSidebarResizableExample,
          })),
        ),
      },
      {
        id: "right",
        title: "Right sidebar",
        previewClassName: "min-h-0",
        description:
          'Use side="right" for navigation on the other edge. The rail follows that edge for pointer and keyboard resizing. This example controls width through SidebarProvider.',
        source: sourceFile("Right sidebar", "src/registry/examples/control-ui/primitives/sidebar.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarRightExample })),
        ),
      },
      {
        id: "sheet",
        title: "Sheet",
        description:
          "Sheet is the edge panel the sidebar uses on small screens, and it works on its own. SheetTrigger opens it, showCloseButton adds a close button named by closeLabel, and SheetHeader, SheetBody, and SheetFooter keep the title and actions in place while the body scrolls.",
        source: sourceFile("Sheet preview", "src/registry/examples/control-ui/primitives/sheet.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sheet").then((mod) => ({ default: mod.PrimitiveSheetExample })),
        ),
      },

      {
        id: "nested-navigation",
        title: "Nested navigation",
        previewClassName: "min-h-0",
        description:
          "Compose Collapsible with SidebarMenuButton and SidebarMenuSub for project subpages. Group labels also render CollapsibleTrigger to fold entire categories. Nested menus hide when the desktop sidebar collapses to icons.",
        source: sourceFile("Nested sidebar", "src/registry/examples/control-ui/primitives/sidebar.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarNestedExample })),
        ),
      },
      {
        id: "floating",
        title: "Floating sidebar",
        previewClassName: "min-h-0",
        description:
          'Use variant="floating" to give the navigation its own bordered surface. On mobile it opens as an edge sheet with the same navigation.',
        source: sourceFile("Floating sidebar", "src/registry/examples/control-ui/primitives/sidebar.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarFloatingExample })),
        ),
      },
      {
        id: "inset",
        title: "Inset workspace",
        previewClassName: "min-h-0",
        description:
          'Use variant="inset" with SidebarInset to frame the content inside the workspace. Each preview contains one complete app shell; use its trigger to collapse the sidebar or open it on mobile.',
        source: sourceFile("Inset sidebar", "src/registry/examples/control-ui/primitives/sidebar.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar").then((mod) => ({ default: mod.PrimitiveSidebarInsetExample })),
        ),
      },
      {
        id: "double-sidebar",
        title: "Double sidebar",
        previewClassName: "min-h-0",
        description:
          'Compose SidebarIconRail and SidebarPanel inside one Sidebar for an icon rail beside a secondary navigation panel. Both share one collapse state, landmark, and mobile sheet: collapsible="icon" keeps the rail and hides the panel. The rail always shows icons with tooltips. layer="raised" lifts a pane onto its own card at the content level; in the inset layout it takes the content card\'s radius, border, and shadow. SidebarProvider defaultWidth sets the combined width in pixels.',
        source: sourceFile("Double sidebar", "src/registry/examples/control-ui/primitives/sidebar-double.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar-double").then((mod) => ({
            default: mod.PrimitiveSidebarDoubleExample,
          })),
        ),
      },
      {
        id: "double-sidebar-content",
        title: "Panel on the content layer",
        previewClassName: "min-h-0",
        description:
          'SidebarPanel layer="content" paints the panel with the SidebarInset surface. In the inset layout, the panel and the content form one card with a single outer edge; the rail stays on the sidebar surface. Collapsing the sidebar returns the content card to its own corners.',
        source: sourceFile("Panel on the content layer", "src/registry/examples/control-ui/primitives/sidebar-double.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/sidebar-double").then((mod) => ({
            default: mod.PrimitiveSidebarDoubleContentExample,
          })),
        ),
      },
    ],
  },
  {
    id: "app-shell",
    category: "layout",
    kind: "Component",
    status: "beta",
    name: "App shell",
    summary:
      "The application container: persistent navigation, header, and screen-corner chrome around changing page content, with one shared scroll policy.",
    paths: {
      registry: {
        target: "components/control-ui/ui/app-shell.tsx",
        example: sourceFile("App shell preview", "src/registry/examples/control-ui/primitives/app-shell.tsx", "example"),
        source: sourceFile("App shell", "src/registry/sources/control-ui/ui/app-shell.tsx", "component"),
        supportFiles: [
          sourceFile("App shell header recipe", "src/registry/sources/control-ui/recipes/app-shell-header.css", "recipe-css"),
          sourceFile("App shell corner recipe", "src/registry/sources/control-ui/recipes/app-shell-corner.css", "recipe-css"),
        ],
        registryKind: "app-shell",
      },
    },
    preview: preview(
      () => import("@/src/registry/examples/control-ui/primitives/app-shell").then((mod) => ({ default: mod.PrimitiveAppShellExample })),
      {
        layout: "contained",
        description:
          'The outlined area is the AppShell container. Collapse the sidebar or toggle loading: the frame stays in place while page content changes. This embedded preview uses layout="contained"; a full application uses the default viewport layout.',
      },
    ),
    galleryPreview: "collapsed",
    additionalPreviews: [
      {
        id: "collapsed",
        title: "Collapsed sidebar",
        description:
          "Start the sidebar as icons with defaultOpen={false} when the shell is narrow, so the page keeps its width until someone expands the navigation.",
        source: sourceFile("App shell collapsed example", "src/registry/examples/control-ui/primitives/app-shell-collapsed.tsx", "example"),
        preview: preview(
          () =>
            import("@/src/registry/examples/control-ui/primitives/app-shell-collapsed").then((mod) => ({
              default: mod.PrimitiveAppShellCollapsedExample,
            })),
          { layout: "contained" },
        ),
      },
      {
        id: "corners",
        title: "Screen corners",
        description:
          "Pin chrome to the corners of the shell. The corners stay put when the sidebar collapses; while it is open, the start corners span its column and the column starts and ends between them.",
        source: sourceFile("App shell corners example", "src/registry/examples/control-ui/primitives/app-shell-corners.tsx", "example"),
        preview: preview(
          () =>
            import("@/src/registry/examples/control-ui/primitives/app-shell-corners").then((mod) => ({
              default: mod.PrimitiveAppShellCornersExample,
            })),
          { layout: "contained" },
        ),
      },
    ],
  },
  {
    id: "page-layout",
    category: "layout",
    kind: "Component",
    status: "beta",
    name: "Page layout",
    summary: "Page shell that owns the scroll container, the shared measure, and the title and actions row.",
    paths: {
      registry: {
        target: "components/control-ui/ui/page-layout.tsx",
        example: sourceFile("Page layout preview", "src/registry/examples/control-ui/primitives/page-layout.tsx", "example"),
        source: sourceFile("Page layout slot", "src/registry/sources/control-ui/ui/page-layout.tsx", "component"),
        supportFiles: [pageLayoutRecipeFile],
        registryKind: "page-layout",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/page-layout").then((mod) => ({ default: mod.PrimitivePageLayoutExample })),
    ),
  },
  {
    id: "scroll-area",
    category: "layout",
    kind: "Component",
    name: "Scroll area",
    summary: "Scroll container with overlay or space-reserving scrollbars, edge fades, and optional progressive blur.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/scroll-area",
    paths: {
      registry: {
        target: "components/control-ui/ui/scroll-area.tsx",
        example: sourceFile("Scroll area preview", "src/registry/examples/control-ui/primitives/scroll-area.tsx", "example"),
        source: sourceFile("Base UI Scroll area slot", "src/registry/sources/control-ui/ui/scroll-area.tsx", "component"),
        supportFiles: [scrollAreaRecipeFile],
        registryKind: "scroll-area",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/scroll-area").then((mod) => ({ default: mod.PrimitiveScrollAreaExample })),
    ),
    additionalPreviews: [
      {
        id: "stable-gutter",
        title: "Stable scrollbar gutter",
        previewClassName: "min-h-80",
        description:
          'Set scrollbarGutter="stable" to reserve space for each unlocked scrollbar, even when the content fits; the reserved gutter stays empty until that axis overflows. Combine it with scrollbarVisibility="always" for persistent tracks on overflowing content. Both props override the skin defaults; Windows XP uses always-visible, space-reserving scrollbars.',
        source: sourceFile("Stable scrollbar gutter", "src/registry/examples/control-ui/primitives/scroll-area.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/scroll-area").then((mod) => ({ default: mod.ScrollAreaGutterExample })),
        ),
      },
      {
        id: "progressive-blur",
        title: "Progressive blur",
        previewClassName: "min-h-80",
        description:
          "Enable blur to soften overflowing edges. Combine it with the default mask, or use mask={false} for blur alone. blurProps.style accepts the ProgressiveBlur knobs. Effects follow each unlocked edge without adding scroll listeners. Where non-round corner shapes are supported, those shapes take priority and disable scroll-edge blur; the mask remains available. Blur samples what is painted inside the nearest masked ancestor, so a scroll area nested in a masked one needs an opaque surface between them; PageLayout's inset viewport paints the page surface for that reason.",
        source: sourceFile("Progressive scroll edges", "src/registry/examples/control-ui/primitives/progressive-blur.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/progressive-blur").then((mod) => ({
            default: mod.ProgressiveBlurScrollExample,
          })),
        ),
      },
    ],
  },
  {
    id: "reveal",
    category: "effects",
    kind: "Component",
    name: "Reveal",
    summary: "Secondary content that appears while its scope is hovered, focused, or holds an open menu, and always shows on touch.",
    paths: {
      registry: {
        target: "components/control-ui/ui/reveal.tsx",
        example: sourceFile("Reveal preview", "src/registry/examples/control-ui/primitives/reveal.tsx", "example"),
        source: sourceFile("Reveal slot", "src/registry/sources/control-ui/ui/reveal.tsx", "component"),
        supportFiles: [
          sourceFile("Reveal recipe — visibility + @property knobs", "src/registry/sources/control-ui/recipes/reveal.css", "recipe-css"),
        ],
        registryKind: "reveal",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/reveal").then((mod) => ({ default: mod.PrimitiveRevealExample })),
    ),
  },
  {
    id: "progressive-blur",
    category: "effects",
    kind: "Component",
    name: "Progressive blur",
    summary: "CSS-driven backdrop blur that grows toward an edge, with masked layers and interruptible staggered transitions.",
    paths: {
      registry: {
        target: "components/control-ui/ui/progressive-blur.tsx",
        example: sourceFile("Progressive blur preview", "src/registry/examples/control-ui/primitives/progressive-blur.tsx", "example"),
        source: sourceFile("Progressive blur", "src/registry/sources/control-ui/ui/progressive-blur.tsx", "component"),
        supportFiles: [sourceFile("Progressive blur recipe", "src/registry/sources/control-ui/recipes/progressive-blur.css", "recipe-css")],

        registryKind: "progressive-blur",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/progressive-blur").then((mod) => ({
        default: mod.PrimitiveProgressiveBlurExample,
      })),
    ),
    additionalPreviews: [
      {
        id: "scroll-edges",
        title: "Scroll edges",
        previewClassName: "min-h-80",
        description:
          "ScrollArea owns overflow and positions the overlays. The viewport fades before sibling blur layers sample the visible surface, keeping text weight stable and scrollbars sharp. Toggle either effect without resetting the scroll position. Reduced motion removes transitions; reduced transparency and forced colors remove both effects.",
        source: sourceFile("Progressive scroll edges", "src/registry/examples/control-ui/primitives/progressive-blur.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/progressive-blur").then((mod) => ({
            default: mod.ProgressiveBlurScrollExample,
          })),
        ),
      },
      {
        id: "horizontal-blur",
        title: "Right-to-left scrolling",
        previewClassName: "min-h-40",
        description:
          'Inline edges follow the scroll direction. Keyboard focus clears the effects so controls stay readable. Pointer input passes through the decorative layers. With Next.js/Turbopack, set experimental.lightningCssFeatures.exclude to ["dir-selector"] to preserve native :dir() matching instead of approximating direction from language.',
        source: sourceFile("Horizontal blur", "src/registry/examples/control-ui/primitives/progressive-blur.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/progressive-blur").then((mod) => ({
            default: mod.ProgressiveBlurHorizontalExample,
          })),
        ),
      },
    ],
  },
  {
    id: "table-of-contents",
    category: "navigation",
    kind: "Component",
    name: "Table of contents",
    summary: "Sticky in-page navigation with scroll-spy range highlighting.",
    paths: {
      registry: {
        target: "components/control-ui/ui/table-of-contents.tsx",
        example: sourceFile("Table of contents preview", "src/registry/examples/control-ui/primitives/table-of-contents.tsx", "example"),
        source: sourceFile("Table of contents slot", "src/registry/sources/control-ui/ui/table-of-contents.tsx", "component"),
        supportFiles: [tableOfContentsRecipeFile],
        registryKind: "table-of-contents",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/table-of-contents").then((mod) => ({
        default: mod.PrimitiveTableOfContentsExample,
      })),
    ),
  },
  {
    id: "timeline",
    category: "display",
    kind: "Component",
    name: "Timeline",
    summary: "Static chronological events with independent status, connectors, descriptions, and metadata.",
    paths: {
      registry: {
        target: "components/control-ui/ui/timeline.tsx",
        example: sourceFile("Timeline preview", "src/registry/examples/control-ui/primitives/timeline.tsx", "example"),
        source: sourceFile("Timeline slot", "src/registry/sources/control-ui/ui/timeline.tsx", "component"),
        supportFiles: [timelineRecipeFile],
        registryKind: "timeline",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/timeline").then((mod) => ({ default: mod.PrimitiveTimelineExample })),
    ),
  },
  {
    id: "stepper",
    category: "navigation",
    kind: "Component",
    name: "Stepper",
    summary: "Static and interactive workflow steps with horizontal and vertical layouts.",
    paths: {
      registry: {
        target: "components/control-ui/ui/stepper.tsx",
        example: sourceFile("Static stepper preview", "src/registry/examples/control-ui/primitives/stepper.tsx", "example"),
        source: sourceFile("Stepper slot", "src/registry/sources/control-ui/ui/stepper.tsx", "component"),
        supportFiles: [stepperRecipeFile],
        registryKind: "stepper",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/stepper").then((mod) => ({ default: mod.PrimitiveStepperExample })),
    ),
    additionalPreviews: [
      {
        id: "controlled-vertical",
        title: "Controlled vertical workflow",
        description: "Application state owns navigation while Stepper derives progress and keeps inactive panels mounted.",
        previewClassName: "min-h-[420px] items-start",
        source: sourceFile("Controlled stepper preview", "src/registry/examples/control-ui/primitives/stepper-controlled.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/stepper-controlled").then((mod) => ({
            default: mod.PrimitiveControlledStepperExample,
          })),
        ),
      },
    ],
  },
  {
    id: "skeleton",
    category: "feedback",
    kind: "Component",
    status: "beta",
    name: "Skeleton",
    summary: "Loading placeholders with seamless shimmer, pulse, and static variants. Match their dimensions to the incoming content.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/skeleton",
    paths: {
      registry: {
        target: "components/control-ui/ui/skeleton.tsx",
        example: sourceFile("Skeleton preview", "src/registry/examples/control-ui/primitives/skeleton.tsx", "example"),
        source: sourceFile("Skeleton slot", "src/registry/sources/control-ui/ui/skeleton.tsx", "component"),
        supportFiles: [skeletonRecipeFile],
        registryKind: "skeleton",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/skeleton").then((mod) => ({ default: mod.PrimitiveSkeletonExample })),
    ),
  },
  {
    id: "slider",
    category: "forms",
    kind: "Component",
    name: "Slider",
    summary: "Single-value or range control with branded and plain treatments.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/slider",
    paths: {
      registry: {
        target: "components/control-ui/ui/slider.tsx",
        example: sourceFile("Slider preview", "src/registry/examples/control-ui/primitives/slider.tsx", "example"),
        source: sourceFile("Base UI Slider slot", "src/registry/sources/control-ui/ui/slider.tsx", "component"),
        supportFiles: [rangeRecipeFile, sliderRecipeFile],
        registryKind: "slider",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/slider").then((mod) => ({ default: mod.PrimitiveSliderExample })),
    ),
  },
  {
    id: "channel-strip",
    category: "forms",
    kind: "Component",
    name: "ChannelStrip",
    summary:
      "Console mixer strips — title, fader, level meter with dB scale, value, and controls — whose rows line up across a Mixer even when a strip leaves a part out.",
    paths: {
      registry: {
        target: "components/control-ui/ui/channel-strip.tsx",
        example: sourceFile("Channel strip preview", "src/registry/examples/control-ui/primitives/channel-strip.tsx", "example"),
        source: sourceFile("Channel strip layout parts", "src/registry/sources/control-ui/ui/channel-strip.tsx", "component"),
        supportFiles: [channelStripRecipeFile],
        registryKind: "channel-strip",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/channel-strip").then((mod) => ({ default: mod.PrimitiveChannelStripExample })),
    ),
  },
  {
    id: "select",
    category: "forms",
    kind: "Component",
    name: "Select",
    summary: "Single-choice picker with a token-matched trigger and floating list.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/select",
    paths: {
      registry: {
        target: "components/control-ui/ui/select.tsx",
        example: sourceFile("Select preview", "src/registry/examples/control-ui/primitives/select.tsx", "example"),
        source: sourceFile("Base UI Select slot", "src/registry/sources/control-ui/ui/select.tsx", "component"),
        supportFiles: [
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
          ...fieldRecipeFiles,
          ...popupRecipeFiles,
        ],
        registryKind: "select",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/select").then((mod) => ({ default: mod.PrimitiveSelectExample })),
    ),
  },
  {
    id: "dropdown-menu",
    category: "actions",
    kind: "Component",
    name: "DropdownMenu",
    summary: "Dropdown menu for actions, resources, labels, separators, and submenus.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/dropdown-menu",
    paths: {
      registry: {
        target: "components/control-ui/ui/dropdown-menu.tsx",
        example: sourceFile("Dropdown menu preview", "src/registry/examples/control-ui/primitives/dropdown-menu.tsx", "example"),
        source: sourceFile("Base UI Dropdown Menu slot", "src/registry/sources/control-ui/ui/dropdown-menu.tsx", "component"),
        supportFiles: [
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
          ...buttonRecipeFiles,
          ...popupRecipeFiles,
        ],
        registryKind: "dropdown-menu",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/dropdown-menu").then((mod) => ({ default: mod.PrimitiveDropdownMenuExample })),
    ),
  },
  {
    id: "context-menu",
    category: "actions",
    kind: "Component",
    name: "Context Menu",
    summary: "Pointer-positioned right-click and long-press menu with nested actions and selection controls.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/context-menu",
    paths: {
      registry: {
        target: "components/control-ui/ui/context-menu.tsx",
        example: sourceFile("Context menu preview", "src/registry/examples/control-ui/primitives/context-menu.tsx", "example"),
        source: sourceFile("Base UI Context menu slot", "src/registry/sources/control-ui/ui/context-menu.tsx", "component"),
        supportFiles: [...popupRecipeFiles],
        registryKind: "context-menu",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/context-menu").then((mod) => ({ default: mod.PrimitiveContextMenuExample })),
    ),
  },
  {
    id: "toggle",
    category: "forms",
    kind: "Component",
    name: "Toggle",
    summary: "Pressed-state button and toggle group built on the Button surface.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/toggle",
    paths: {
      registry: {
        target: "components/control-ui/ui/toggle.tsx",
        example: sourceFile("Toggle preview", "src/registry/examples/control-ui/primitives/toggle.tsx", "example"),
        source: sourceFile("Base UI Toggle slot", "src/registry/sources/control-ui/ui/toggle.tsx", "component"),
        supportFiles: [...buttonRecipeFiles],
        registryKind: "toggle",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/toggle").then((mod) => ({ default: mod.PrimitiveToggleExample })),
    ),
    additionalPreviews: [
      {
        id: "sliding-selection",
        title: "Sliding selection",
        description:
          'indicator="slide" draws the selection as one thumb that slides to the pressed item, and the pressed item drops its own fill. The thumb follows resizes and moves instantly under reduced motion. Style it with the --cui-track-highlight-* knobs. A group with multiple keeps painting each pressed item itself. Set indicators: { "toggle-group": "slide" } in a skin to make it the default.',
        source: sourceFile("Toggle sliding selection preview", "src/registry/examples/control-ui/primitives/toggle-slide.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/toggle-slide").then((mod) => ({
            default: mod.PrimitiveToggleSlideExample,
          })),
        ),
      },
    ],
  },
  {
    id: "switch",
    category: "forms",
    kind: "Component",
    name: "Switch",
    summary: "On/off control with token-driven track, thumb, and press motion.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/switch",
    paths: {
      registry: {
        target: "components/control-ui/ui/switch.tsx",
        example: sourceFile("Switch preview", "src/registry/examples/control-ui/primitives/switch.tsx", "example"),
        source: sourceFile("Base UI Switch slot", "src/registry/sources/control-ui/ui/switch.tsx", "component"),
        supportFiles: [switchRecipeFile],
        registryKind: "switch",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/switch").then((mod) => ({ default: mod.PrimitiveSwitchExample })),
    ),
  },
  {
    id: "dialog",
    category: "overlays",
    kind: "Component",
    name: "Dialog",
    summary: "Modal dialog for focused tasks, confirmations, and custom panels.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/dialog",
    paths: {
      registry: {
        target: "components/control-ui/ui/dialog.tsx",
        example: sourceFile("Dialog preview", "src/registry/examples/control-ui/primitives/dialog.tsx", "example"),
        source: sourceFile("Base UI Dialog slot", "src/registry/sources/control-ui/ui/dialog.tsx", "component"),
        supportFiles: [...popupRecipeFiles],
        registryKind: "dialog",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/dialog").then((mod) => ({ default: mod.PrimitiveDialogExample })),
    ),
  },
  {
    id: "popover",
    category: "overlays",
    kind: "Component",
    name: "Popover",
    summary: "Anchored floating panel for inline settings and contextual content.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/popover",
    paths: {
      registry: {
        target: "components/control-ui/ui/popover.tsx",
        example: sourceFile("Popover preview", "src/registry/examples/control-ui/primitives/popover.tsx", "example"),
        source: sourceFile("Base UI Popover slot", "src/registry/sources/control-ui/ui/popover.tsx", "component"),
        supportFiles: [...popupRecipeFiles],
        registryKind: "popover",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/popover").then((mod) => ({ default: mod.PrimitivePopoverExample })),
    ),
  },
  {
    id: "tooltip",
    category: "overlays",
    kind: "Component",
    name: "Tooltip",
    summary: "Hover or focus hint popup with Base UI positioning and Control UI tokens.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/tooltip",
    paths: {
      registry: {
        target: "components/control-ui/ui/tooltip.tsx",
        example: sourceFile("Tooltip preview", "src/registry/examples/control-ui/primitives/tooltip.tsx", "example"),
        source: sourceFile("Base UI Tooltip slot", "src/registry/sources/control-ui/ui/tooltip.tsx", "component"),
        supportFiles: [...popupRecipeFiles],
        registryKind: "tooltip",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/tooltip").then((mod) => ({ default: mod.PrimitiveTooltipExample })),
    ),
  },
  {
    id: "rich-tooltip",
    category: "overlays",
    kind: "Component",
    name: "Rich tooltip",
    summary:
      "Persistent anchored tip for onboarding tours, walkthroughs, and new-feature announcements — dismissible, with optional media and step counter.",
    paths: {
      registry: {
        target: "components/control-ui/ui/rich-tooltip.tsx",
        example: sourceFile("Rich tooltip preview", "src/registry/examples/control-ui/primitives/rich-tooltip.tsx", "example"),
        source: sourceFile("Base UI Popover slot", "src/registry/sources/control-ui/ui/rich-tooltip.tsx", "component"),
        supportFiles: [
          sourceFile("Tour navigation", "src/registry/sources/control-ui/ui/rich-tooltip-tour.ts", "support"),
          surfaceVariantsFile,
          richTooltipRecipeFile,
          ...popupRecipeFiles,
        ],
        registryKind: "rich-tooltip",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/rich-tooltip").then((mod) => ({
        default: mod.PrimitiveRichTooltipExample,
      })),
    ),
    galleryPreview: "in-panel",
    additionalPreviews: [
      {
        id: "in-panel",
        title: "Inside a panel",
        description:
          "Portal the tip into its panel with container so it scrolls and clips with the panel, and keep the page still with scrollAnchorIntoView and initialFocus off when the tip announces rather than guides.",
        source: sourceFile(
          "Rich tooltip in a panel example",
          "src/registry/examples/control-ui/primitives/rich-tooltip-in-panel.tsx",
          "example",
        ),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/rich-tooltip-in-panel").then((mod) => ({
            default: mod.PrimitiveRichTooltipInPanelExample,
          })),
        ),
      },
    ],
  },
  {
    id: "drawer",
    category: "overlays",
    kind: "Component",
    name: "Drawer",
    summary: "Swipeable edge panel for mobile sheets and off-canvas surfaces.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/drawer",
    paths: {
      registry: {
        target: "components/control-ui/ui/drawer.tsx",
        example: sourceFile("Drawer preview", "src/registry/examples/control-ui/primitives/drawer.tsx", "example"),
        source: sourceFile("Base UI Drawer slot", "src/registry/sources/control-ui/ui/drawer.tsx", "component"),
        supportFiles: [...popupRecipeFiles, drawerRecipeFile],
        registryKind: "drawer",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/drawer").then((mod) => ({ default: mod.PrimitiveDrawerExample })),
    ),
    additionalPreviews: [
      {
        id: "nested",
        title: "Nested drawers",
        description: "Open a multi-step flow without unmounting the parent drawer or losing its focus-managed context.",
        previewClassName: "min-h-[240px]",
        source: sourceFile("Nested drawer preview", "src/registry/examples/control-ui/primitives/drawer-nested.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/drawer-nested").then((mod) => ({
            default: mod.PrimitiveNestedDrawerExample,
          })),
        ),
      },
      {
        id: "sides",
        title: "Drawer sides",
        description: "Match the drawer placement and dismissal gesture to any viewport edge.",
        previewClassName: "min-h-[240px]",
        source: sourceFile("Drawer sides preview", "src/registry/examples/control-ui/primitives/drawer-sides.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/drawer-sides").then((mod) => ({
            default: mod.PrimitiveDrawerSidesExample,
          })),
        ),
      },
      {
        id: "floating",
        title: "Floating drawers",
        description: "Inset the popup from its edge on any side so the panel reads as a detached, fully rounded surface.",
        previewClassName: "min-h-[240px]",
        source: sourceFile("Floating drawer preview", "src/registry/examples/control-ui/primitives/drawer-floating.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/drawer-floating").then((mod) => ({
            default: mod.PrimitiveFloatingDrawerExample,
          })),
        ),
      },
      {
        id: "scrollable",
        title: "Scrollable content",
        description: "Keep the header and close action visible while a longer drawer body scrolls.",
        previewClassName: "min-h-[240px]",
        source: sourceFile("Scrollable drawer preview", "src/registry/examples/control-ui/primitives/drawer-scrollable.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/drawer-scrollable").then((mod) => ({
            default: mod.PrimitiveScrollableDrawerExample,
          })),
        ),
      },
    ],
  },
  {
    id: "responsive-dialog",
    category: "overlays",
    kind: "Component",
    name: "Responsive dialog",
    summary: "Modal dialog on desktop that becomes a swipeable bottom drawer on mobile.",
    paths: {
      registry: {
        target: "components/control-ui/ui/responsive-dialog.tsx",
        example: sourceFile("Responsive dialog preview", "src/registry/examples/control-ui/primitives/responsive-dialog.tsx", "example"),
        source: sourceFile("Responsive dialog composition", "src/registry/sources/control-ui/ui/responsive-dialog.tsx", "component"),
        registryKind: "responsive-dialog",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/responsive-dialog").then((mod) => ({
        default: mod.PrimitiveResponsiveDialogExample,
      })),
    ),
  },
  {
    id: "toast",
    category: "feedback",
    kind: "Component",
    name: "Toast",
    summary: "Transient notifications with a callable toast API and single Toaster mount.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/sonner",
    paths: {
      registry: {
        target: "components/control-ui/ui/toast.tsx",
        example: sourceFile("Toast preview", "src/registry/examples/control-ui/primitives/toast.tsx", "example"),
        source: sourceFile("Base UI Toast slot", "src/registry/sources/control-ui/ui/toast.tsx", "component"),
        supportFiles: [...popupRecipeFiles, toastRecipeFile],
        registryKind: "toast",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/toast").then((mod) => ({ default: mod.PrimitiveToastExample })),
    ),
  },
  {
    id: "input",
    category: "forms",
    kind: "Component",
    name: "Input",
    summary: "Text field primitive sized and styled to match other controls.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/input",
    paths: {
      registry: {
        target: "components/control-ui/ui/input.tsx",
        example: sourceFile("Input preview", "src/registry/examples/control-ui/primitives/input.tsx", "example"),
        source: sourceFile("Base UI Input slot", "src/registry/sources/control-ui/ui/input.tsx", "component"),
        supportFiles: [
          ...fieldRecipeFiles,
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
        ],
        registryKind: "input",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/input").then((mod) => ({ default: mod.PrimitiveInputExample })),
    ),
  },
  {
    id: "input-group",
    category: "forms",
    kind: "Component",
    name: "Input group",
    summary: "Joined input wrapper for addons, icons, and a shared focus indicator.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/input-group",
    paths: {
      registry: {
        target: "components/control-ui/ui/input-group.tsx",
        example: sourceFile("Input group preview", "src/registry/examples/control-ui/primitives/input-group.tsx", "example"),
        source: sourceFile("Input group slot", "src/registry/sources/control-ui/ui/input-group.tsx", "component"),
        supportFiles: [
          ...fieldRecipeFiles,
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
        ],
        registryKind: "input-group",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/input-group").then((mod) => ({ default: mod.PrimitiveInputGroupExample })),
    ),
  },
  {
    id: "dropzone",
    category: "forms",
    kind: "Component",
    status: "beta",
    name: "Dropzone",
    summary: "Composable file intake with validation, managed selection, and drag-activated overlays.",
    paths: {
      registry: {
        target: "components/control-ui/ui/dropzone.tsx",
        example: sourceFile("Dropzone preview", "src/registry/examples/control-ui/primitives/dropzone.tsx", "example"),
        source: sourceFile("Dropzone slot", "src/registry/sources/control-ui/ui/dropzone.tsx", "component"),
        supportFiles: [
          sourceFile("Dropzone hook", "src/registry/hooks/use-dropzone.ts", "hook"),
          sourceFile("Dropzone file policy", "src/registry/lib/dropzone-validation.ts", "policy"),
          dropzoneRecipeFile,
        ],

        registryKind: "dropzone",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/dropzone").then((mod) => ({
        default: mod.PrimitiveDropzoneExample,
      })),
    ),
    additionalPreviews: [
      {
        id: "invisible-overlay",
        title: "Invisible overlay",
        description: "Document drag tracking reveals a bounded workspace overlay; only the Area accepts the drop.",
        previewClassName: "min-h-[420px]",
        source: sourceFile("Invisible overlay preview", "src/registry/examples/control-ui/primitives/dropzone-overlay.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/dropzone-overlay").then((mod) => ({
            default: mod.PrimitiveDropzoneOverlayExample,
          })),
        ),
      },
      {
        id: "compact",
        title: "Compact",
        description:
          'size="sm" turns the trigger into a one-row drop bar for composers and forms: a control-height surface, start-aligned content, and a smaller default icon. The --cui-dropzone-surface-* knobs size both the trigger and the overlay.',
        source: sourceFile("Compact dropzone", "src/registry/examples/control-ui/primitives/dropzone-compact.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/dropzone-compact").then((mod) => ({
            default: mod.PrimitiveDropzoneCompactExample,
          })),
        ),
      },
    ],
  },
  {
    id: "phone-input",
    category: "forms",
    kind: "Component",
    name: "Phone input",
    summary: "International phone field with country search, E.164 values, and Zod validation helpers.",
    paths: {
      registry: {
        target: "components/control-ui/ui/phone-input.tsx",
        example: sourceFile("Phone input preview", "src/registry/examples/control-ui/primitives/phone-input.tsx", "example"),
        source: sourceFile("International phone input", "src/registry/sources/control-ui/ui/phone-input.tsx", "component"),
        supportFiles: [
          sourceFile("Phone number schemas", "src/registry/lib/phone-number.ts", "util"),
          sourceFile("Phone input formatting", "src/registry/lib/phone-input-format.ts", "util"),
          phoneInputRecipeFile,
        ],

        registryKind: "phone-input",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/phone-input").then((mod) => ({ default: mod.PrimitivePhoneInputExample })),
    ),
  },
  {
    id: "command",
    category: "actions",
    kind: "Component",
    name: "Command",
    summary: "Command palette with token-matched dialog, input, and result rows.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/command",
    paths: {
      registry: {
        target: "components/control-ui/ui/command.tsx",
        example: sourceFile("Command preview", "src/registry/examples/control-ui/primitives/command.tsx", "example"),
        source: sourceFile("cmdk Command slot", "src/registry/sources/control-ui/ui/command.tsx", "component"),
        supportFiles: [surfaceVariantsFile, ...popupRecipeFiles],
        registryKind: "command",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/command").then((mod) => ({ default: mod.PrimitiveCommandExample })),
    ),
    additionalPreviews: [
      {
        id: "descriptions",
        title: "Item descriptions",
        description:
          "Stack CommandItemTitle and CommandItemDescription in CommandItemContent for slash menus and block pickers. The description stays muted on the highlighted row; skins tune it through --cui-popup-item-description-foreground and --cui-popup-item-description-font-size.",
        source: sourceFile(
          "Command descriptions preview",
          "src/registry/examples/control-ui/primitives/command-descriptions.tsx",
          "example",
        ),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/command-descriptions").then((mod) => ({
            default: mod.PrimitiveCommandDescriptionsExample,
          })),
        ),
      },
    ],
  },
  {
    id: "kbd",
    category: "display",
    kind: "Component",
    name: "Kbd",
    summary: "Keyboard shortcut chip and chord group.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/kbd",
    paths: {
      registry: {
        target: "components/control-ui/ui/kbd.tsx",
        example: sourceFile("Kbd preview", "src/registry/examples/control-ui/primitives/kbd.tsx", "example"),
        source: sourceFile("Kbd slot", "src/registry/sources/control-ui/ui/kbd.tsx", "component"),
        supportFiles: [kbdRecipeFile],
        registryKind: "kbd",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/kbd").then((mod) => ({ default: mod.PrimitiveKbdExample })),
    ),
  },
  {
    id: "checkbox",
    category: "forms",
    kind: "Component",
    name: "Checkbox",
    summary: "Single checkbox control with checked and indeterminate states.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/checkbox",
    paths: {
      registry: {
        target: "components/control-ui/ui/checkbox.tsx",
        example: sourceFile("Checkbox preview", "src/registry/examples/control-ui/primitives/checkbox.tsx", "example"),
        source: sourceFile("Base UI Checkbox slot", "src/registry/sources/control-ui/ui/checkbox.tsx", "component"),
        supportFiles: [choiceRecipeFile],
        registryKind: "checkbox",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/checkbox").then((mod) => ({ default: mod.PrimitiveCheckboxExample })),
    ),
  },
  {
    id: "radio-group",
    category: "forms",
    kind: "Component",
    name: "Radio group",
    summary: "Single-choice radio set for plans, filters, and option lists.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/radio-group",
    paths: {
      registry: {
        target: "components/control-ui/ui/radio-group.tsx",
        example: sourceFile("Radio group preview", "src/registry/examples/control-ui/primitives/radio-group.tsx", "example"),
        source: sourceFile("Base UI Radio group slot", "src/registry/sources/control-ui/ui/radio-group.tsx", "component"),
        supportFiles: [choiceRecipeFile],
        registryKind: "radio-group",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/radio-group").then((mod) => ({ default: mod.PrimitiveRadioGroupExample })),
    ),
  },
  {
    id: "accordion",
    category: "layout",
    kind: "Component",
    name: "Accordion",
    summary: "Stacked disclosure rows with measured panel animation.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/accordion",
    paths: {
      registry: {
        target: "components/control-ui/ui/accordion.tsx",
        example: sourceFile("Accordion preview", "src/registry/examples/control-ui/primitives/accordion.tsx", "example"),
        source: sourceFile("Base UI Accordion slot", "src/registry/sources/control-ui/ui/accordion.tsx", "component"),
        supportFiles: [accordionRecipeFile],
        registryKind: "accordion",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/accordion").then((mod) => ({ default: mod.PrimitiveAccordionExample })),
    ),
  },
  {
    id: "avatar",
    category: "display",
    kind: "Component",
    name: "Avatar",
    summary: "Profile image with initials fallback and composable overlapping groups.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/avatar",
    paths: {
      registry: {
        target: "components/control-ui/ui/avatar.tsx",
        example: sourceFile("Avatar preview", "src/registry/examples/control-ui/primitives/avatar.tsx", "example"),
        source: sourceFile("Base UI Avatar slot", "src/registry/sources/control-ui/ui/avatar.tsx", "component"),
        supportFiles: [avatarRecipeFile],
        registryKind: "avatar",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/avatar").then((mod) => ({ default: mod.PrimitiveAvatarExample })),
    ),
  },
  {
    id: "progress",
    category: "feedback",
    kind: "Component",
    name: "Progress",
    summary: "Determinate task progress with optional label and value rows.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/progress",
    paths: {
      registry: {
        target: "components/control-ui/ui/progress.tsx",
        example: sourceFile("Progress preview", "src/registry/examples/control-ui/primitives/progress.tsx", "example"),
        source: sourceFile("Base UI Progress slot", "src/registry/sources/control-ui/ui/progress.tsx", "component"),
        supportFiles: [rangeRecipeFile],
        registryKind: "progress",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/progress").then((mod) => ({ default: mod.PrimitiveProgressExample })),
    ),
  },
  {
    id: "hover-card",
    category: "overlays",
    kind: "Component",
    name: "Hover card",
    summary: "Hover or focus preview panel for profiles, links, and contextual details.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/hover-card",
    paths: {
      registry: {
        target: "components/control-ui/ui/hover-card.tsx",
        example: sourceFile("Hover card preview", "src/registry/examples/control-ui/primitives/hover-card.tsx", "example"),
        source: sourceFile("Base UI Preview card slot", "src/registry/sources/control-ui/ui/hover-card.tsx", "component"),
        supportFiles: [surfaceVariantsFile, ...popupRecipeFiles],
        registryKind: "hover-card",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/hover-card").then((mod) => ({ default: mod.PrimitiveHoverCardExample })),
    ),
  },
  {
    id: "alert-dialog",
    category: "overlays",
    kind: "Component",
    name: "Alert dialog",
    summary: "Modal confirmation dialog for destructive or blocking decisions.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/alert-dialog",
    paths: {
      registry: {
        target: "components/control-ui/ui/alert-dialog.tsx",
        example: sourceFile("Alert dialog preview", "src/registry/examples/control-ui/primitives/alert-dialog.tsx", "example"),
        source: sourceFile("Base UI Alert dialog slot", "src/registry/sources/control-ui/ui/alert-dialog.tsx", "component"),
        supportFiles: [surfaceVariantsFile, ...popupRecipeFiles],
        registryKind: "alert-dialog",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/alert-dialog").then((mod) => ({ default: mod.PrimitiveAlertDialogExample })),
    ),
  },
  {
    id: "menubar",
    category: "actions",
    kind: "Component",
    name: "Menubar",
    summary: "Desktop command bar with nested menus, shortcuts, and separators.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/menubar",
    paths: {
      registry: {
        target: "components/control-ui/ui/menubar.tsx",
        example: sourceFile("Menubar preview", "src/registry/examples/control-ui/primitives/menubar.tsx", "example"),
        source: sourceFile("Base UI Menubar slot", "src/registry/sources/control-ui/ui/menubar.tsx", "component"),
        supportFiles: [
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
          ...buttonRecipeFiles,
          ...popupRecipeFiles,
        ],
        registryKind: "menubar",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/menubar").then((mod) => ({ default: mod.PrimitiveMenubarExample })),
    ),
  },
  {
    id: "navigation-menu",
    category: "navigation",
    kind: "Component",
    name: "Navigation menu",
    summary: "Site navigation menu with a shared animated viewport.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/navigation-menu",
    paths: {
      registry: {
        target: "components/control-ui/ui/navigation-menu.tsx",
        example: sourceFile("Navigation menu preview", "src/registry/examples/control-ui/primitives/navigation-menu.tsx", "example"),
        source: sourceFile("Base UI Navigation Menu slot", "src/registry/sources/control-ui/ui/navigation-menu.tsx", "component"),
        supportFiles: [
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
          ...buttonRecipeFiles,
          ...popupRecipeFiles,
        ],
        registryKind: "navigation-menu",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/navigation-menu").then((mod) => ({
        default: mod.PrimitiveNavigationMenuExample,
      })),
    ),
  },
  {
    id: "field",
    category: "forms",
    kind: "Component",
    name: "Field",
    summary: "Form field wrapper for labels, descriptions, errors, and validity state.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/field",
    paths: {
      registry: {
        target: "components/control-ui/ui/field.tsx",
        example: sourceFile("Field preview", "src/registry/examples/control-ui/primitives/field.tsx", "example"),
        source: sourceFile("Base UI Field slot", "src/registry/sources/control-ui/ui/field.tsx", "component"),
        supportFiles: [...fieldRecipeFiles],
        registryKind: "field",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/field").then((mod) => ({ default: mod.PrimitiveFieldExample })),
    ),
    additionalPreviews: [
      {
        id: "choice-card",
        title: "Choice card",
        description:
          'FieldLabel variant="card" turns a label around a Radio or Checkbox into a selectable tile. The whole card selects the control, its border and fill follow the checked state, one focus ring wraps the card, and a disabled control disables the card. Wrap each card in FieldItem so every label targets its own control inside one Field; in a grid, every card fills its row to the tallest one.',
        source: sourceFile("Choice card", "src/registry/examples/control-ui/primitives/field-choice-card.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/field-choice-card").then((mod) => ({
            default: mod.PrimitiveFieldChoiceCardExample,
          })),
        ),
      },
    ],
  },
  {
    id: "form",
    category: "forms",
    kind: "Component",
    name: "Form",
    summary: "Form wrapper that coordinates field validation and returned errors.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/form",
    paths: {
      registry: {
        target: "components/control-ui/ui/form.tsx",
        example: sourceFile("Form preview", "src/registry/examples/control-ui/primitives/form.tsx", "example"),
        source: sourceFile("Base UI Form slot", "src/registry/sources/control-ui/ui/form.tsx", "component"),
        registryKind: "form",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/form").then((mod) => ({ default: mod.PrimitiveFormExample })),
    ),
  },
  {
    id: "native-select",
    category: "forms",
    kind: "Component",
    name: "Native select",
    summary: "Native select control styled to match the Control UI control family.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/native-select",
    paths: {
      registry: {
        target: "components/control-ui/ui/native-select.tsx",
        example: sourceFile("Native select preview", "src/registry/examples/control-ui/primitives/native-select.tsx", "example"),
        source: sourceFile("Native select slot", "src/registry/sources/control-ui/ui/native-select.tsx", "component"),
        supportFiles: [
          ...fieldRecipeFiles,
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
        ],
        registryKind: "native-select",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/native-select").then((mod) => ({ default: mod.PrimitiveNativeSelectExample })),
    ),
  },
  {
    id: "textarea",
    category: "forms",
    kind: "Component",
    name: "Textarea",
    summary: "Multiline text field with CSS-first auto-growth.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/textarea",
    paths: {
      registry: {
        target: "components/control-ui/ui/textarea.tsx",
        example: sourceFile("Textarea preview", "src/registry/examples/control-ui/primitives/textarea.tsx", "example"),
        source: sourceFile("Textarea slot", "src/registry/sources/control-ui/ui/textarea.tsx", "component"),
        supportFiles: [...fieldRecipeFiles],
        registryKind: "textarea",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/textarea").then((mod) => ({ default: mod.PrimitiveTextareaExample })),
    ),
  },
  {
    id: "input-otp",
    category: "forms",
    kind: "Component",
    name: "Input OTP",
    summary: "One-time-code field with grouped, focus-aware slots.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/input-otp",
    paths: {
      registry: {
        target: "components/control-ui/ui/input-otp.tsx",
        example: sourceFile("Input OTP preview", "src/registry/examples/control-ui/primitives/input-otp.tsx", "example"),
        source: sourceFile("Base UI OtpField slot", "src/registry/sources/control-ui/ui/input-otp.tsx", "component"),
        supportFiles: [...fieldRecipeFiles],
        registryKind: "input-otp",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/input-otp").then((mod) => ({ default: mod.PrimitiveInputOtpExample })),
    ),
  },
  {
    id: "combobox",
    category: "forms",
    kind: "Component",
    name: "Combobox",
    summary: "Searchable single-select with input and floating option list.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/combobox",
    paths: {
      registry: {
        target: "components/control-ui/ui/combobox.tsx",
        example: sourceFile("Combobox preview", "src/registry/examples/control-ui/primitives/combobox.tsx", "example"),
        source: sourceFile("Base UI Combobox slot", "src/registry/sources/control-ui/ui/combobox.tsx", "component"),
        supportFiles: [
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
          ...fieldRecipeFiles,
          surfaceVariantsFile,
          ...popupRecipeFiles,
        ],

        registryKind: "combobox",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/combobox").then((mod) => ({ default: mod.PrimitiveComboboxExample })),
    ),
    additionalPreviews: [
      {
        id: "leading-addon",
        title: "Leading addon",
        description:
          "Wrap ComboboxInput in ComboboxInputGroup to put an icon or prefix before the text. The group draws the field surface, the trigger moves to a trailing addon, and pressing an addon focuses the input.",
        source: sourceFile(
          "Combobox leading addon preview",
          "src/registry/examples/control-ui/primitives/combobox-input-group.tsx",
          "example",
        ),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/combobox-input-group").then((mod) => ({
            default: mod.PrimitiveComboboxInputGroupExample,
          })),
        ),
      },
    ],
  },
  {
    id: "alert",
    category: "feedback",
    kind: "Component",
    status: "beta",
    name: "Alert",
    summary: "Inline status panel for callouts, errors, and notices.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/alert",
    paths: {
      registry: {
        target: "components/control-ui/ui/alert.tsx",
        example: sourceFile("Alert preview", "src/registry/examples/control-ui/primitives/alert.tsx", "example"),
        source: sourceFile("Alert slot", "src/registry/sources/control-ui/ui/alert.tsx", "component"),
        supportFiles: [alertRecipeFile],
        registryKind: "alert",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/alert").then((mod) => ({ default: mod.PrimitiveAlertExample })),
    ),
  },
  {
    id: "badge",
    category: "display",
    kind: "Component",
    name: "Badge",
    summary: "Compact status, label, or count chip.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/badge",
    paths: {
      registry: {
        target: "components/control-ui/ui/badge.tsx",
        example: sourceFile("Badge preview", "src/registry/examples/control-ui/primitives/badge.tsx", "example"),
        source: sourceFile("Badge slot", "src/registry/sources/control-ui/ui/badge.tsx", "component"),
        supportFiles: [sourceFile("Theme tokens", "src/registry/sources/control-ui/theme.css", "tokens"), badgeRecipeFile],
        registryKind: "badge",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/badge").then((mod) => ({ default: mod.PrimitiveBadgeExample })),
    ),
  },
  {
    id: "card",
    category: "layout",
    kind: "Component",
    name: "Card",
    summary: "Content surface for panels, tiles, and settings groups.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/card",
    paths: {
      registry: {
        target: "components/control-ui/ui/card.tsx",
        example: sourceFile("Card preview", "src/registry/examples/control-ui/primitives/card.tsx", "example"),
        source: sourceFile("Card slot", "src/registry/sources/control-ui/ui/card.tsx", "component"),
        supportFiles: [cardRecipeFile],

        registryKind: "card",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/card").then((mod) => ({ default: mod.PrimitiveCardExample })),
    ),
  },
  {
    id: "table",
    category: "display",
    kind: "Component",
    name: "Table",
    summary: "Responsive data table for lists, comparisons, and structured records.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/table",
    paths: {
      registry: {
        target: "components/control-ui/ui/table.tsx",
        example: sourceFile("Table preview", "src/registry/examples/control-ui/primitives/table.tsx", "example"),
        source: sourceFile("Table slot", "src/registry/sources/control-ui/ui/table.tsx", "component"),
        supportFiles: [tableRecipeFile],
        registryKind: "table",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/table").then((mod) => ({ default: mod.PrimitiveTableExample })),
    ),
    additionalPreviews: [
      {
        id: "sticky-header",
        title: "Sticky header",
        description:
          "maxHeight turns the table into a vertical scroll region, and stickyHeader keeps the column headings pinned while the rows scroll beneath them.",
        source: sourceFile("Sticky header table preview", "src/registry/examples/control-ui/primitives/table-sticky-header.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/table-sticky-header").then((mod) => ({
            default: mod.PrimitiveTableStickyHeaderExample,
          })),
        ),
      },
    ],
  },
  {
    id: "aspect-ratio",
    category: "layout",
    kind: "Component",
    name: "Aspect ratio",
    summary: "Holds a ratio computed at runtime. Ratios known at build time need no component: aspect-video, aspect-square, aspect-[4/3].",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/aspect-ratio",
    paths: {
      registry: {
        target: "components/control-ui/ui/aspect-ratio.tsx",
        example: sourceFile("Aspect ratio preview", "src/registry/examples/control-ui/primitives/aspect-ratio.tsx", "example"),
        source: sourceFile("Aspect ratio slot", "src/registry/sources/control-ui/ui/aspect-ratio.tsx", "component"),
        registryKind: "aspect-ratio",
      },
    },
    preview: preview(
      () =>
        import("@/src/registry/examples/control-ui/primitives/aspect-ratio").then((mod) => ({ default: mod.PrimitiveAspectRatioExample })),
      { layout: "grid" },
    ),
    additionalPreviews: [
      {
        id: "runtime-ratio",
        title: "Runtime ratio",
        previewClassName: "min-h-80",
        description:
          "Reach for the component when the ratio only exists at runtime. Tailwind compiles the classes it can read in the source, so an aspect-[] class assembled from a variable never becomes a rule; the component writes the value as an inline style instead.",
        source: sourceFile("Runtime aspect ratio", "src/registry/examples/control-ui/primitives/aspect-ratio.tsx", "example"),
        preview: preview(
          () =>
            import("@/src/registry/examples/control-ui/primitives/aspect-ratio").then((mod) => ({
              default: mod.AspectRatioRuntimeExample,
            })),
          { layout: "stack" },
        ),
      },
    ],
  },
  {
    id: "button-group",
    category: "actions",
    kind: "Component",
    name: "Button group",
    summary: "Joined button group for toolbars, split actions, and segmented controls.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/button-group",
    paths: {
      registry: {
        target: "components/control-ui/ui/button-group.tsx",
        example: sourceFile("Button group preview", "src/registry/examples/control-ui/primitives/button-group.tsx", "example"),
        source: sourceFile("Button group slot", "src/registry/sources/control-ui/ui/button-group.tsx", "component"),
        supportFiles: [buttonGroupRecipeFile],

        registryKind: "button-group",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/button-group").then((mod) => ({ default: mod.PrimitiveButtonGroupExample })),
    ),
  },
  {
    id: "empty",
    category: "feedback",
    kind: "Component",
    status: "beta",
    name: "Empty",
    summary: "Empty-state layout for blank lists, zero results, and new workspaces.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/empty",
    paths: {
      registry: {
        target: "components/control-ui/ui/empty.tsx",
        example: sourceFile("Empty preview", "src/registry/examples/control-ui/primitives/empty.tsx", "example"),
        source: sourceFile("Empty slot", "src/registry/sources/control-ui/ui/empty.tsx", "component"),
        supportFiles: [emptyRecipeFile],
        registryKind: "empty",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/empty").then((mod) => ({ default: mod.PrimitiveEmptyExample })),
    ),
  },
  {
    id: "item",
    category: "display",
    kind: "Component",
    status: "beta",
    name: "Item",
    summary: "List row with media, content, and trailing actions.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/item",
    paths: {
      registry: {
        target: "components/control-ui/ui/item.tsx",
        example: sourceFile("Item preview", "src/registry/examples/control-ui/primitives/item.tsx", "example"),
        source: sourceFile("Item slot", "src/registry/sources/control-ui/ui/item.tsx", "component"),
        supportFiles: [itemRecipeFile],

        registryKind: "item",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/item").then((mod) => ({ default: mod.PrimitiveItemExample })),
    ),
  },
  {
    id: "pagination",
    category: "navigation",
    kind: "Component",
    name: "Pagination",
    summary: "Page navigation for long lists and result sets.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/pagination",
    paths: {
      registry: {
        target: "components/control-ui/ui/pagination.tsx",
        example: sourceFile("Pagination preview", "src/registry/examples/control-ui/primitives/pagination.tsx", "example"),
        source: sourceFile("Pagination slot", "src/registry/sources/control-ui/ui/pagination.tsx", "component"),
        supportFiles: [paginationRecipeFile],
        registryKind: "pagination",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/pagination").then((mod) => ({ default: mod.PrimitivePaginationExample })),
    ),
  },
  {
    id: "breadcrumb",
    category: "navigation",
    kind: "Component",
    name: "Breadcrumb",
    summary: "Location trail with links, the current page, and collapsed levels.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/breadcrumb",
    paths: {
      registry: {
        target: "components/control-ui/ui/breadcrumb.tsx",
        example: sourceFile("Breadcrumb preview", "src/registry/examples/control-ui/primitives/breadcrumb.tsx", "example"),
        source: sourceFile("Breadcrumb slot", "src/registry/sources/control-ui/ui/breadcrumb.tsx", "component"),
        supportFiles: [breadcrumbRecipeFile],
        registryKind: "breadcrumb",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/breadcrumb").then((mod) => ({ default: mod.PrimitiveBreadcrumbExample })),
    ),
  },
  {
    id: "separator",
    category: "display",
    kind: "Component",
    name: "Separator",
    summary: "Horizontal or vertical hairline divider.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/separator",
    paths: {
      registry: {
        target: "components/control-ui/ui/separator.tsx",
        example: sourceFile("Separator preview", "src/registry/examples/control-ui/primitives/separator.tsx", "example"),
        source: sourceFile("Base UI Separator slot", "src/registry/sources/control-ui/ui/separator.tsx", "component"),
        supportFiles: [separatorRecipeFile],
        registryKind: "separator",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/separator").then((mod) => ({ default: mod.PrimitiveSeparatorExample })),
    ),
  },
  {
    id: "live-status",
    category: "feedback",
    kind: "Component",
    name: "Live status",
    summary: "Always-mounted polite status region that announces changes to assistive technology.",
    paths: {
      registry: {
        target: "components/control-ui/ui/live-status.tsx",
        example: sourceFile("Live status preview", "src/registry/examples/control-ui/primitives/live-status.tsx", "example"),
        source: sourceFile("Live status slot", "src/registry/sources/control-ui/ui/live-status.tsx", "component"),
        registryKind: "live-status",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/live-status").then((mod) => ({ default: mod.PrimitiveLiveStatusExample })),
    ),
  },
  {
    id: "spinner",
    category: "feedback",
    kind: "Component",
    name: "Spinner",
    summary: "Accessible loading indicator for pending buttons, panels, and inline waits.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/spinner",
    paths: {
      registry: {
        target: "components/control-ui/ui/spinner.tsx",
        example: sourceFile("Spinner preview", "src/registry/examples/control-ui/primitives/spinner.tsx", "example"),
        source: sourceFile("Spinner slot", "src/registry/sources/control-ui/ui/spinner.tsx", "component"),
        supportFiles: [spinnerRecipeFile],
        registryKind: "spinner",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/spinner").then((mod) => ({ default: mod.PrimitiveSpinnerExample })),
    ),
  },
  {
    id: "swap",
    category: "feedback",
    kind: "Component",
    name: "Swap",
    summary: "Animated hand-off between the states of a button or label: copied, pending, done.",
    paths: {
      registry: {
        target: "components/control-ui/ui/swap.tsx",
        example: sourceFile("Swap preview", "src/registry/examples/control-ui/primitives/swap.tsx", "example"),
        source: sourceFile("Swap slot", "src/registry/sources/control-ui/ui/swap.tsx", "component"),
        supportFiles: [swapRecipeFile],
        registryKind: "swap",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/swap").then((mod) => ({ default: mod.PrimitiveSwapExample })),
    ),
  },
  {
    id: "meter",
    category: "display",
    kind: "Component",
    name: "Meter",
    summary: "Static range meter for quota, storage, score, or usage values.",
    paths: {
      registry: {
        target: "components/control-ui/ui/meter.tsx",
        example: sourceFile("Meter preview", "src/registry/examples/control-ui/primitives/meter.tsx", "example"),
        source: sourceFile("Base UI Meter slot", "src/registry/sources/control-ui/ui/meter.tsx", "component"),
        supportFiles: [rangeRecipeFile],
        registryKind: "meter",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/meter").then((mod) => ({ default: mod.PrimitiveMeterExample })),
    ),
  },
  {
    id: "level-meter",
    category: "display",
    kind: "Component",
    name: "LevelMeter",
    summary: "Live audio level in dBFS with warning and clip zones and a peak hold, painted without React renders.",
    paths: {
      registry: {
        target: "components/control-ui/ui/level-meter.tsx",
        example: sourceFile("Level meter preview", "src/registry/examples/control-ui/primitives/level-meter.tsx", "example"),
        source: sourceFile("Level meter slot", "src/registry/sources/control-ui/ui/level-meter.tsx", "component"),
        supportFiles: [rangeRecipeFile, levelMeterRecipeFile],
        registryKind: "level-meter",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/level-meter").then((mod) => ({ default: mod.PrimitiveLevelMeterExample })),
    ),
  },
  {
    id: "chart",
    category: "display",
    kind: "Component",
    name: "Chart",
    summary: "Gradient-first charts on TanStack Charts: themed host, presets that return real definitions, and the full grammar.",
    paths: {
      registry: {
        target: "components/control-ui/ui/chart.tsx",
        example: sourceFile("Chart preview", "src/registry/examples/control-ui/primitives/chart.tsx", "example"),
        source: sourceFile("Chart host parts", "src/registry/sources/control-ui/ui/chart.tsx", "component"),
        supportFiles: [
          sourceFile("Palette", "src/registry/sources/control-ui/ui/chart-colors.ts", "colors"),
          sourceFile("Curves", "src/registry/sources/control-ui/ui/chart-curves.ts", "curves"),
          sourceFile("Series model", "src/registry/sources/control-ui/ui/chart-series.ts", "series"),
          sourceFile("Building blocks", "src/registry/sources/control-ui/ui/chart-marks.ts", "marks"),
          sourceFile("Cartesian presets", "src/registry/sources/control-ui/ui/chart-cartesian.ts", "cartesian"),
          sourceFile("Polar presets", "src/registry/sources/control-ui/ui/chart-polar.ts", "polar"),
          chartRecipeFile,
          chartPartsRecipeFile,
        ],
        registryKind: "chart",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/chart").then((mod) => ({ default: mod.PrimitiveChartExample })),
    ),
    previewClassName: "min-h-[480px]",
    additionalPreviews: [
      {
        id: "line",
        title: "Line",
        description: "Smooth lines with dots for comparing a few series over time; the crosshair groups every series at the hovered month.",
        source: sourceFile("Line chart", "src/registry/examples/control-ui/primitives/chart-cartesian.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-cartesian").then((mod) => ({ default: mod.ChartLineExample })),
        ),
      },
      {
        id: "bar",
        title: "Bar",
        description: "Grouped vertical bars compare categories side by side; negative values hang below the zero line.",
        source: sourceFile("Bar chart", "src/registry/examples/control-ui/primitives/chart-cartesian.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-cartesian").then((mod) => ({ default: mod.ChartBarExample })),
        ),
      },
      {
        id: "bar-horizontal",
        title: "Horizontal stacked bar",
        description: "Horizontal bars fit long category names. Switch between absolute stacks and a percent share of each row.",
        source: sourceFile("Horizontal bar chart", "src/registry/examples/control-ui/primitives/chart-cartesian.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-cartesian").then((mod) => ({
            default: mod.ChartBarHorizontalExample,
          })),
        ),
      },
      {
        id: "scatter",
        title: "Scatter",
        description: "Correlation between two measures, with bubble size for a third and color for the group.",
        source: sourceFile("Scatter chart", "src/registry/examples/control-ui/primitives/chart-cartesian.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-cartesian").then((mod) => ({ default: mod.ChartScatterExample })),
        ),
      },
      {
        id: "donut",
        title: "Donut",
        description: "Share of a total, with the total itself in ChartCenter. A hatched slice marks the catch-all bucket.",
        source: sourceFile("Donut chart", "src/registry/examples/control-ui/primitives/chart-polar.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-polar").then((mod) => ({ default: mod.ChartDonutExample })),
        ),
      },
      {
        id: "radial-bar",
        title: "Radial bar",
        description: "Progress rings toward a shared goal; the hatched track shows what remains.",
        source: sourceFile("Radial bar chart", "src/registry/examples/control-ui/primitives/chart-polar.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-polar").then((mod) => ({ default: mod.ChartRadialBarExample })),
        ),
      },
      {
        id: "sparkline",
        title: "Sparkline",
        description: "Axis-free trend lines sized for KPI cards; they skip focus and tooltips so the card stays one tab stop.",
        source: sourceFile("Sparkline KPI cards", "src/registry/examples/control-ui/primitives/chart-showcase.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-showcase").then((mod) => ({ default: mod.ChartSparklineExample })),
        ),
      },
      {
        id: "status",
        title: "Status page",
        description:
          "Axis-free status charts. xScale and yScale take axis: false; a series color accepts any CSS color such as var(--success), and on bars a function of the row colors each bar by its own day. A numeric radius rounds every bar corner, and formatValue(value, row) reads the whole row for the tooltip.",
        source: sourceFile("Status page", "src/registry/examples/control-ui/primitives/chart-status.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-status").then((mod) => ({ default: mod.ChartStatusExample })),
        ),
      },
      {
        id: "hatched",
        title: "Actual vs. forecast",
        description:
          "Hatching separates projected from measured values: a dashed hatched forecast area, and a hatched planned series in bars. Hatch patterns come from the palette, so a series with a CSS color paints solid.",
        source: sourceFile("Hatched forecast", "src/registry/examples/control-ui/primitives/chart-showcase.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-showcase").then((mod) => ({ default: mod.ChartHatchedExample })),
        ),
      },
      {
        id: "interactive-legend",
        title: "Interactive legend",
        description: "Legend toggles hide series. Colors resolve from the full series list, so the remaining series keep their hue.",
        source: sourceFile("Interactive legend", "src/registry/examples/control-ui/primitives/chart-showcase.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-showcase").then((mod) => ({ default: mod.ChartLegendExample })),
        ),
      },
      {
        id: "states",
        title: "Loading and empty",
        description:
          "Compose Skeleton while data loads and Empty when it arrives with no rows; presets accept an empty array without throwing.",
        source: sourceFile("Loading and empty states", "src/registry/examples/control-ui/primitives/chart-showcase.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/chart-showcase").then((mod) => ({ default: mod.ChartStatesExample })),
        ),
      },
    ],
  },
  {
    id: "tree",
    category: "display",
    kind: "Component",
    name: "Tree",
    summary: "Accessible tree view with roving keyboard navigation, single/multi selection, and animated disclosure.",
    paths: {
      registry: {
        target: "components/control-ui/ui/tree.tsx",
        example: sourceFile("Tree preview", "src/registry/examples/control-ui/primitives/tree.tsx", "example"),
        source: sourceFile("Tree slot", "src/registry/sources/control-ui/ui/tree.tsx", "component"),
        supportFiles: [treeRecipeFile],

        registryKind: "tree",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/tree").then((mod) => ({ default: mod.PrimitiveTreeExample })),
    ),
    additionalPreviews: [
      {
        id: "multiple-selection",
        title: "Multiple selection",
        description:
          'selectionMode="multiple" lets Ctrl or Command click toggle items and Shift click or Shift with the arrow keys extend a range; Ctrl or Command with A selects every item. The sliding selection indicator is off in this mode.',
        source: sourceFile("Tree multiple selection preview", "src/registry/examples/control-ui/primitives/tree-multiple.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/tree-multiple").then((mod) => ({
            default: mod.PrimitiveTreeMultipleExample,
          })),
        ),
      },
      {
        id: "open-and-expand",
        title: "Rows that open and expand",
        description:
          "expandOnClick={false} on a TreeItem makes a click or Enter open the row without expanding it, for rows that are a page and hold others too. Its chevron and the arrow keys expand it.",
        source: sourceFile(
          "Tree open and expand preview",
          "src/registry/examples/control-ui/primitives/tree-open-and-expand.tsx",
          "example",
        ),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/tree-open-and-expand").then((mod) => ({
            default: mod.PrimitiveTreeOpenAndExpandExample,
          })),
        ),
      },
    ],
  },
  {
    id: "checkbox-group",
    category: "forms",
    kind: "Component",
    name: "Checkbox Group",
    summary: "Multi-select checkbox set with shared state and select-all support.",
    paths: {
      registry: {
        target: "components/control-ui/ui/checkbox-group.tsx",
        example: sourceFile("Checkbox group preview", "src/registry/examples/control-ui/primitives/checkbox-group.tsx", "example"),
        source: sourceFile("Base UI Checkbox group slot", "src/registry/sources/control-ui/ui/checkbox-group.tsx", "component"),
        registryKind: "checkbox-group",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/checkbox-group").then((mod) => ({
        default: mod.PrimitiveCheckboxGroupExample,
      })),
    ),
  },
  {
    id: "autocomplete",
    category: "forms",
    kind: "Component",
    name: "Autocomplete",
    summary: "Free-text input with search-as-you-type suggestions.",
    paths: {
      registry: {
        target: "components/control-ui/ui/autocomplete.tsx",
        example: sourceFile("Autocomplete preview", "src/registry/examples/control-ui/primitives/autocomplete.tsx", "example"),
        source: sourceFile("Base UI Autocomplete slot", "src/registry/sources/control-ui/ui/autocomplete.tsx", "component"),
        supportFiles: [
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
          ...fieldRecipeFiles,
          surfaceVariantsFile,
          ...popupRecipeFiles,
        ],

        registryKind: "autocomplete",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/autocomplete").then((mod) => ({ default: mod.PrimitiveAutocompleteExample })),
    ),
    additionalPreviews: [
      {
        id: "leading-addon",
        title: "Leading addon",
        description:
          "Wrap AutocompleteInput in AutocompleteInputGroup to put a search icon or prefix before the text. The group draws the field surface, the clear button moves to a trailing addon, and the popup still aligns to the whole group.",
        source: sourceFile(
          "Autocomplete leading addon preview",
          "src/registry/examples/control-ui/primitives/autocomplete-input-group.tsx",
          "example",
        ),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/autocomplete-input-group").then((mod) => ({
            default: mod.PrimitiveAutocompleteInputGroupExample,
          })),
        ),
      },
    ],
  },
  {
    id: "number-field",
    category: "forms",
    kind: "Component",
    name: "Number Field",
    summary: "Numeric input with stepper buttons and optional drag-to-change behavior.",
    paths: {
      registry: {
        target: "components/control-ui/ui/number-field.tsx",
        example: sourceFile("Number field preview", "src/registry/examples/control-ui/primitives/number-field.tsx", "example"),
        source: sourceFile("Base UI Number field slot", "src/registry/sources/control-ui/ui/number-field.tsx", "component"),
        supportFiles: [
          ...fieldRecipeFiles,
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
        ],
        registryKind: "number-field",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/number-field").then((mod) => ({
        default: mod.PrimitiveNumberFieldExample,
      })),
    ),
  },
  {
    id: "trigger-menu",
    category: "actions",
    kind: "Component",
    status: "beta",
    name: "Trigger Menu",
    summary: "Caret-anchored command or mention menu for text editors.",
    paths: {
      registry: {
        target: "components/control-ui/ui/trigger-menu.tsx",
        example: sourceFile("Trigger menu preview", "src/registry/examples/control-ui/primitives/trigger-menu.tsx", "example"),
        source: sourceFile("Trigger menu slot", "src/registry/sources/control-ui/ui/trigger-menu.tsx", "component"),
        supportFiles: [
          sourceFile("Trigger menu engine", "src/registry/hooks/use-trigger-menu.ts", "engine"),
          sourceFile("Textarea binding", "src/registry/hooks/use-textarea-trigger-menu.ts", "binding"),
          sourceFile("Trigger detection", "src/registry/lib/trigger-detect.ts", "detect"),
          surfaceVariantsFile,
          ...popupRecipeFiles,
        ],
        registryKind: "trigger-menu",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/trigger-menu").then((mod) => ({ default: mod.PrimitiveTriggerMenuExample })),
    ),
  },
  {
    id: "toolbar",
    category: "actions",
    kind: "Component",
    name: "Toolbar",
    summary: "Roving-focus toolbar for editor controls and compact actions.",
    paths: {
      registry: {
        target: "components/control-ui/ui/toolbar.tsx",
        example: sourceFile("Toolbar preview", "src/registry/examples/control-ui/primitives/toolbar.tsx", "example"),
        source: sourceFile("Toolbar slot", "src/registry/sources/control-ui/ui/toolbar.tsx", "component"),
        supportFiles: [toolbarRecipeFile, ...popupRecipeFiles],
        registryKind: "toolbar",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/toolbar").then((mod) => ({ default: mod.PrimitiveToolbarExample })),
    ),
    additionalPreviews: [
      {
        id: "floating-editor",
        title: "Floating editor toolbar",
        description:
          'Use variant="floating" for the shared popover surface, with skin-aware glass, borders, and shadows. Position it with layout classes.',
        source: sourceFile("Floating toolbar preview", "src/registry/examples/control-ui/primitives/toolbar-floating.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/toolbar-floating").then((mod) => ({
            default: mod.PrimitiveFloatingToolbarExample,
          })),
        ),
        previewClassName: "min-h-[256px]",
      },
    ],
  },
  {
    id: "dockable-panel",
    category: "layout",
    kind: "Component",
    name: "Dockable Panel",
    summary: "Non-modal workspace panel that moves between two explicit edge slots with a mobile Drawer fallback.",
    status: "experimental",
    paths: {
      registry: {
        target: "components/control-ui/ui/dockable-panel.tsx",
        example: sourceFile("Dockable panel preview", "src/registry/examples/control-ui/primitives/dockable-panel.tsx", "example"),
        source: sourceFile("Dockable panel slot", "src/registry/sources/control-ui/ui/dockable-panel.tsx", "component"),
        supportFiles: [
          sourceFile("Docking geometry", "src/registry/sources/control-ui/ui/dockable-panel-geometry.ts", "geometry"),
          sourceFile("Mobile hook", "src/registry/hooks/use-mobile.ts", "hook"),
          dockablePanelRecipeFile,
        ],

        registryKind: "dockable-panel",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/dockable-panel").then((mod) => ({
        default: mod.PrimitiveDockablePanelExample,
      })),
    ),
  },
  {
    id: "infinite-canvas",
    category: "layout",
    kind: "Component",
    name: "Infinite Canvas",
    summary: "Pan-and-zoom spatial workspace for arranging content without fixed bounds.",
    status: "experimental",
    paths: {
      registry: {
        target: "components/control-ui/ui/infinite-canvas.tsx",
        example: sourceFile("Infinite canvas preview", "src/registry/examples/control-ui/primitives/infinite-canvas.tsx", "example"),
        source: sourceFile("Infinite canvas", "src/registry/sources/control-ui/ui/infinite-canvas.tsx", "component"),
        supportFiles: [
          sourceFile("Infinite canvas camera math", "src/registry/lib/infinite-canvas-camera.ts", "camera"),
          sourceFile("Infinite canvas camera store", "src/registry/lib/infinite-canvas-camera-store.ts", "camera"),
          sourceFile("Infinite canvas navigation", "src/registry/lib/infinite-canvas-navigation.ts", "navigation"),
          infiniteCanvasRecipeFile,
        ],

        registryKind: "infinite-canvas",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/infinite-canvas").then((mod) => ({
        default: mod.PrimitiveInfiniteCanvasExample,
      })),
    ),
    previewClassName: "min-h-[640px]",
    additionalPreviews: [
      {
        id: "embedded",
        title: "Embedded in a panel",
        description:
          'chrome="embedded" drops the canvas radius and rim so it sits flush inside a card, panel, or split view that already draws the frame.',
        source: sourceFile(
          "Embedded infinite canvas preview",
          "src/registry/examples/control-ui/primitives/infinite-canvas-embedded.tsx",
          "example",
        ),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/infinite-canvas-embedded").then((mod) => ({
            default: mod.PrimitiveInfiniteCanvasEmbeddedExample,
          })),
        ),
      },
    ],
  },
  {
    id: "flow",
    category: "layout",
    kind: "Component",
    name: "Flow",
    summary: "Node graph editor parts that skin React Flow with Control UI tokens.",
    status: "experimental",
    paths: {
      registry: {
        target: "components/control-ui/ui/flow.tsx",
        example: sourceFile("Flow preview", "src/registry/examples/control-ui/primitives/flow.tsx", "example"),
        source: sourceFile("Flow", "src/registry/sources/control-ui/ui/flow.tsx", "component"),
        supportFiles: [flowRecipeFile],

        registryKind: "flow",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/flow").then((mod) => ({
        default: mod.PrimitiveFlowExample,
      })),
    ),
    previewClassName: "min-h-[640px]",
  },
  {
    id: "resize-handle",
    category: "layout",
    kind: "Component",
    name: "Resize Handle",
    summary: "Edge and corner grip for resizing a positioned box; the host owns the drag math.",
    status: "experimental",
    paths: {
      registry: {
        target: "components/control-ui/ui/resize-handle.tsx",
        example: sourceFile("Resize handle preview", "src/registry/examples/control-ui/primitives/resize-handle.tsx", "example"),
        source: sourceFile("Resize handle", "src/registry/sources/control-ui/ui/resize-handle.tsx", "component"),
        supportFiles: [resizeHandleRecipeFile],

        registryKind: "resize-handle",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/resize-handle").then((mod) => ({
        default: mod.PrimitiveResizeHandleExample,
      })),
    ),
  },
  {
    id: "morphing-panel",
    category: "layout",
    kind: "Component",
    name: "Morphing Panel",
    summary:
      "A compact control that expands into settings, workspace navigation, or an inline confirmation, with stable alignment and keyboard dismissal.",
    status: "experimental",
    paths: {
      registry: {
        target: "components/control-ui/ui/morphing-panel.tsx",
        example: sourceFile("Morphing panel preview", "src/registry/examples/control-ui/primitives/morphing-panel.tsx", "example"),
        source: sourceFile("Morphing panel slot", "src/registry/sources/control-ui/ui/morphing-panel.tsx", "component"),
        supportFiles: [morphingPanelRecipeFile],
        registryKind: "morphing-panel",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/morphing-panel").then((mod) => ({
        default: mod.PrimitiveMorphingPanelExample,
      })),
    ),
    previewClassName: "h-[360px]",
    additionalPreviews: [
      {
        id: "anchored-menu",
        title: "A menu that grows from the corner",
        previewClassName: "min-h-96",
        description:
          "MorphingPanelPositioner keeps the bottom-start edge fixed as the surface expands. Give the positioner a bounded area; start and end follow the reading direction. Use ordinary navigation controls inside the panel.",
        source: sourceFile("Anchored workspace menu", "src/registry/examples/control-ui/primitives/morphing-panel.tsx", "example"),
        preview: preview(
          () =>
            import("@/src/registry/examples/control-ui/primitives/morphing-panel").then((mod) => ({
              default: mod.PrimitiveMorphingPanelMenuExample,
            })),
          { layout: "full" },
        ),
      },
      {
        id: "save-confirmation",
        title: "Save, then confirm in place",
        previewClassName: "min-h-96",
        description:
          "A save control expands into a labelled, non-modal confirmation. autoFocus moves focus into the surface; Cancel, Confirm save, and Escape return it to the trigger. Header, Body, and Footer keep actions visible while long content scrolls. For a blocking modal, use Dialog instead.",
        source: sourceFile("Inline save confirmation", "src/registry/examples/control-ui/primitives/morphing-panel.tsx", "example"),
        preview: preview(
          () =>
            import("@/src/registry/examples/control-ui/primitives/morphing-panel").then((mod) => ({
              default: mod.PrimitiveMorphingPanelConfirmationExample,
            })),
          { layout: "full" },
        ),
      },
    ],
  },
  {
    id: "color-picker",
    category: "forms",
    kind: "Component",
    name: "Color Picker",
    summary: "Color input with picker UI, formats, presets, contrast helpers, and a gradient editor with draggable stops.",
    status: "beta",
    paths: {
      registry: {
        target: "components/control-ui/ui/color-picker.tsx",
        example: sourceFile("Color picker preview", "src/registry/examples/control-ui/primitives/color-picker.tsx", "example"),
        source: sourceFile("Color picker slot", "src/registry/sources/control-ui/ui/color-picker.tsx", "component"),
        supportFiles: [
          sourceFile("Color engine", "src/registry/lib/color.ts", "color-engine"),
          sourceFile("WCAG contrast", "src/registry/lib/contrast.ts", "contrast"),
          sourceFile("Color area drag hook", "src/registry/hooks/use-color-area.ts", "hook"),
          sourceFile("Control variants", "src/registry/sources/control-ui/control-variants.ts", "control-variants"),
          sourceFile("Gradient editor", "src/registry/sources/control-ui/ui/gradient-editor.tsx", "support"),
          surfaceVariantsFile,
          ...colorPickerRecipeFiles,
          gradientEditorRecipeFile,
          ...popupRecipeFiles,
        ],
        registryKind: "color-picker",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/color-picker").then((mod) => ({ default: mod.PrimitiveColorPickerExample })),
    ),
    galleryPreview: "inline-panel",
    additionalPreviews: [
      {
        id: "inline-panel",
        title: "Inline panel",
        description:
          "Render the editor in place with ColorPickerPanel when the color is the main task, like a theme or brand settings page.",
        source: sourceFile("Inline color panel example", "src/registry/examples/control-ui/primitives/color-picker-inline.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/color-picker-inline").then((mod) => ({
            default: mod.PrimitiveColorPickerInlineExample,
          })),
        ),
      },
      {
        id: "wheel",
        title: "Color wheel",
        description: "The wheel sets hue by angle and saturation by distance from the center; the brightness strip completes the color.",
        source: sourceFile("Color wheel example", "src/registry/examples/control-ui/primitives/color-picker-wheel.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/color-picker-wheel").then((mod) => ({
            default: mod.PrimitiveColorPickerWheelExample,
          })),
        ),
      },
      {
        id: "strips",
        title: "Inline strips",
        description: "Each strip edits one coordinate of the same color, so the parts fit a toolbar or inspector row without a popup.",
        source: sourceFile("Inline color strips example", "src/registry/examples/control-ui/primitives/color-picker-strips.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/color-picker-strips").then((mod) => ({
            default: mod.PrimitiveColorPickerStripsExample,
          })),
        ),
      },
      {
        id: "gradient-editor",
        title: "Gradient editor",
        description:
          "Drag stops along the track, pick each stop color with the same picker, and read back a CSS gradient. readOnly keeps the gradient visible and focusable without edits; disabled dims it and blocks interaction.",
        source: sourceFile("Gradient editor example", "src/registry/examples/control-ui/primitives/gradient-editor.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/gradient-editor").then((mod) => ({
            default: mod.PrimitiveGradientEditorExample,
          })),
        ),
      },
    ],
  },
  {
    id: "emoji-picker",
    category: "forms",
    kind: "Component",
    name: "Emoji Picker",
    summary: "Searchable, virtualized emoji grid with skin-aware cells, an active emoji footer, and an emoji-or-icon tabbed variant.",
    status: "beta",
    paths: {
      registry: {
        target: "components/control-ui/ui/emoji-picker.tsx",
        example: sourceFile("Emoji picker preview", "src/registry/examples/control-ui/primitives/emoji-picker.tsx", "example"),
        source: sourceFile("Frimousse emoji picker slot", "src/registry/sources/control-ui/ui/emoji-picker.tsx", "component"),
        supportFiles: [emojiPickerRecipeFile],
        registryKind: "emoji-picker",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/emoji-picker").then((mod) => ({ default: mod.PrimitiveEmojiPickerExample })),
    ),
    additionalPreviews: [
      {
        id: "reactions",
        previewClassName: "min-h-[200px]",
        title: "Chat reactions",
        description:
          "Pick a common reaction or expand the same popover to search all emoji. The app owns reaction counts and recent emoji.",
        source: sourceFile("Chat reaction example", "src/registry/examples/control-ui/primitives/emoji-reactions.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/emoji-reactions").then((mod) => ({ default: mod.EmojiReactionsExample })),
        ),
      },
      {
        id: "emoji-or-icon",
        previewClassName: "min-h-[200px]",
        title: "Emoji or icon",
        description: "Emoji and icon selection in one popover with an animated height between panels.",
        source: sourceFile("Emoji and icon picker example", "src/registry/examples/control-ui/primitives/emoji-icon-picker.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/emoji-icon-picker").then((mod) => ({
            default: mod.PrimitiveEmojiIconPickerExample,
          })),
        ),
      },
    ],
  },
  {
    id: "icon-picker",
    category: "forms",
    kind: "Component",
    name: "Icon Picker",
    summary: "Searchable icon grid and color swatches using an app-supplied icon catalog.",
    status: "beta",
    paths: {
      registry: {
        target: "components/control-ui/ui/icon-picker.tsx",
        example: sourceFile("Icon picker preview", "src/registry/examples/control-ui/primitives/icon-picker.tsx", "example"),
        source: sourceFile("Icon picker slots", "src/registry/sources/control-ui/ui/icon-picker.tsx", "component"),
        supportFiles: [sourceFile("Icon picker recipe", "src/registry/sources/control-ui/recipes/icon-picker.css", "recipe-css")],
        registryKind: "icon-picker",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/icon-picker").then((mod) => ({ default: mod.PrimitiveIconPickerExample })),
    ),
  },
  {
    id: "resizable",
    category: "layout",
    kind: "Component",
    status: "beta",
    name: "Resizable",
    summary: "Accessible resizable panel groups and split layouts with keyboard support.",
    paths: {
      registry: {
        target: "components/control-ui/ui/resizable.tsx",
        example: sourceFile("Resizable preview", "src/registry/examples/control-ui/primitives/resizable.tsx", "example"),
        source: sourceFile("Resizable slot", "src/registry/sources/control-ui/ui/resizable.tsx", "component"),
        supportFiles: [resizableRecipeFile],
        registryKind: "resizable",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/resizable").then((mod) => ({ default: mod.PrimitiveResizableExample })),
    ),
    additionalPreviews: [
      {
        id: "hover-handle",
        title: "Hover handle",
        description:
          'variant="hover" leaves the track transparent until the separator is hovered, focused, or dragged, then fades in a gradient line from --cui-resizable-handle-hover-background (--cui-resizable-handle-active-background while dragging) to transparent.',
        previewClassName: "min-h-[320px]",
        source: sourceFile("Hover handle example", "src/registry/examples/control-ui/primitives/resizable-hover-handle.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/resizable-hover-handle").then((mod) => ({
            default: mod.PrimitiveResizableHoverHandleExample,
          })),
        ),
      },
      {
        id: "layout",
        title: "Static and contents layouts",
        description:
          'layout="static" keeps the group\'s box and orientation but drops its panels and handles, so each panel\'s children become flex items of the group; space them with gap. layout="contents" drops the group too, so the children join the parent\'s layout. Both disable resizing. Switching layout only changes CSS: panel children stay mounted and keep their state, such as a live video preview.',
        previewClassName: "min-h-[400px]",
        source: sourceFile("Layout example", "src/registry/examples/control-ui/primitives/resizable.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/resizable").then((mod) => ({
            default: mod.PrimitiveResizableLayoutExample,
          })),
        ),
      },
      {
        id: "floating-panel",
        title: "Floating panel",
        description:
          "ResizableFloatingPanel floats one panel over its positioned parent, so the content behind stays full-bleed. Its width lives in --resizable-floating-width: drag the inner edge, use the arrow keys (Shift for bigger steps), Home and End for the limits, or double-click to restore defaultSize. Sizes are pixels; the panel never grows past its parent.",
        previewClassName: "min-h-[360px]",
        source: sourceFile("Floating panel example", "src/registry/examples/control-ui/primitives/resizable-floating.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/resizable-floating").then((mod) => ({
            default: mod.PrimitiveResizableFloatingExample,
          })),
        ),
      },
    ],
  },
  {
    id: "calendar",
    category: "forms",
    kind: "Component",
    name: "Calendar",
    summary: "Date selection grid built on react-day-picker and themed through tokens.",
    paths: {
      registry: {
        target: "components/control-ui/ui/calendar.tsx",
        example: sourceFile("Calendar preview", "src/registry/examples/control-ui/primitives/calendar.tsx", "example"),
        source: sourceFile("Calendar slot", "src/registry/sources/control-ui/ui/calendar.tsx", "component"),
        supportFiles: [calendarRecipeFile],
        registryKind: "calendar",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/calendar").then((mod) => ({ default: mod.PrimitiveCalendarExample })),
    ),
    additionalPreviews: [
      {
        id: "date-picker",
        title: "Date picker",
        description: "Compose Calendar with a Button trigger and Popover when the date grid should open from a field.",
        previewClassName: "min-h-[320px]",
        source: sourceFile("Date picker example", "src/registry/examples/control-ui/primitives/date-picker.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/date-picker").then((mod) => ({
            default: mod.PrimitiveDatePickerExample,
          })),
        ),
      },
    ],
  },
  {
    id: "typography",
    category: "content",
    kind: "Component",
    name: "Typography",
    summary:
      "Heading and Text over the token-driven type scale: level is the document outline, size is the rung, tone is the color role, className stays layout-only. TextLink is the underlined link inside prose. A bare text-* rung is for HTML React doesn't render as components, such as email HTML; MDX maps its tags to Heading and Text.",
    shadcnDocsUrl: "https://ui.shadcn.com/docs/components/typography",
    paths: {
      registry: {
        target: "components/control-ui/ui/typography.tsx",
        example: sourceFile("Type specimen", "src/registry/examples/control-ui/primitives/typography.tsx", "example"),
        source: sourceFile("Heading and Text", "src/registry/sources/control-ui/ui/typography.tsx", "component"),
        supportFiles: [
          sourceFile("Theme tokens", "src/registry/sources/control-ui/theme.css", "tokens"),
          sourceFile("Markdown headings", "src/registry/sources/control-ui/ui/markdown-heading.ts", "component"),
        ],
        registryKind: "typography",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/typography").then((mod) => ({ default: mod.TypographyTokensExample })),
    ),
  },
  {
    id: "code",
    category: "content",
    kind: "Component",
    name: "Code",
    summary: "Shared code surface: Shiki-highlighted lines, gutter, clean copy, editable content, and virtualization for large files.",
    paths: {
      registry: {
        target: "components/control-ui/ui/code.tsx",
        example: sourceFile("Code preview", "src/registry/examples/control-ui/primitives/code.tsx", "example"),
        source: sourceFile("Code slot", "src/registry/sources/control-ui/ui/code.tsx", "component"),
        supportFiles: [
          sourceFile("Shiki tokenizer", "src/registry/lib/code-tokens.ts", "tokenizer"),
          sourceFile("Code + diff tokens", "src/registry/sources/control-ui/code.css", "code-css"),
          codeRecipeFile,
        ],
        registryKind: "code",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/code").then((mod) => ({ default: mod.PrimitiveCodeExample })),
    ),
    additionalPreviews: [
      {
        id: "headerless",
        title: "Headerless copy",
        description: "Use an icon copy action when the filename row would add noise.",
        source: sourceFile("Headerless code preview", "src/registry/examples/control-ui/primitives/code-headerless.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/code-headerless").then((mod) => ({
            default: mod.PrimitiveCodeHeaderlessExample,
          })),
        ),
        previewClassName: "min-h-[220px]",
      },
      {
        id: "editable",
        title: "Editable files",
        description: "CodeEditable makes the surface writable; wrap Code in Tabs and put TabsList in the header to switch files.",
        source: sourceFile("Editable code preview", "src/registry/examples/control-ui/primitives/code-editable.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/code-editable").then((mod) => ({
            default: mod.PrimitiveCodeEditableExample,
          })),
        ),
        previewClassName: "min-h-[320px]",
      },
    ],
  },
  {
    id: "code-diff",
    category: "content",
    kind: "Component",
    name: "Code Diff",
    summary: "Unified or split diff from a git patch or a before/after pair, with word-level intra-line highlighting.",
    paths: {
      registry: {
        target: "components/control-ui/ui/code-diff.tsx",
        example: sourceFile("Code diff preview", "src/registry/examples/control-ui/primitives/code-diff.tsx", "example"),
        source: sourceFile("Code diff slot", "src/registry/sources/control-ui/ui/code-diff.tsx", "component"),
        supportFiles: [
          sourceFile("Diff engine", "src/registry/lib/diff.ts", "diff-engine"),
          sourceFile("Shiki tokenizer", "src/registry/lib/code-tokens.ts", "tokenizer"),
          sourceFile("Code + diff tokens", "src/registry/sources/control-ui/code.css", "code-css"),
          codeDiffRecipeFile,
        ],
        registryKind: "code-diff",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/code-diff").then((mod) => ({ default: mod.PrimitiveCodeDiffExample })),
    ),
    additionalPreviews: [
      {
        id: "headerless",
        title: "Headerless copy",
        description: "Use the same copy affordance when a diff does not need its filename and stats row.",
        source: sourceFile(
          "Headerless code diff preview",
          "src/registry/examples/control-ui/primitives/code-diff-headerless.tsx",
          "example",
        ),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/code-diff-headerless").then((mod) => ({
            default: mod.PrimitiveCodeDiffHeaderlessExample,
          })),
        ),
        previewClassName: "min-h-[220px]",
      },
      {
        id: "review",
        title: "Line selection and annotations",
        description: "Select line numbers by click, drag, Shift, Cmd/Ctrl or arrow keys, and anchor a full-width annotation after a line.",
        source: sourceFile("Code diff review preview", "src/registry/examples/control-ui/primitives/code-diff-review.tsx", "example"),
        preview: preview(() =>
          import("@/src/registry/examples/control-ui/primitives/code-diff-review").then((mod) => ({
            default: mod.PrimitiveCodeDiffReviewExample,
          })),
        ),
        previewClassName: "min-h-[300px]",
      },
    ],
  },
  {
    id: "markdown",
    category: "content",
    kind: "Component",
    name: "Markdown",
    summary: "Rendered agent markdown (GFM) whose code fences compose Code, and diff fences compose CodeDiff.",
    paths: {
      registry: {
        target: "components/control-ui/ui/markdown.tsx",
        example: sourceFile("Markdown preview", "src/registry/examples/control-ui/primitives/markdown.tsx", "example"),
        source: sourceFile("Markdown slot", "src/registry/sources/control-ui/ui/markdown.tsx", "component"),
        supportFiles: [
          sourceFile(
            "Markdown root and prose parts, without optional peers",
            "src/registry/sources/control-ui/ui/markdown-elements.tsx",
            "component",
          ),
          sourceFile(
            "Fenced code renderer and the full component map",
            "src/registry/sources/control-ui/ui/markdown-components.tsx",
            "component",
          ),
          sourceFile("Diff engine", "src/registry/lib/diff.ts", "diff-engine"),
          sourceFile("Shiki tokenizer", "src/registry/lib/code-tokens.ts", "tokenizer"),
          sourceFile("Code + diff tokens", "src/registry/sources/control-ui/code.css", "code-css"),
          markdownRecipeFile,
        ],
        registryKind: "markdown",
      },
    },
    preview: preview(() =>
      import("@/src/registry/examples/control-ui/primitives/markdown").then((mod) => ({ default: mod.PrimitiveMarkdownExample })),
    ),
  },
] as const;
