export const guideCodeIds = [
  "skin-install",
  "all-install",
  "skin-scaffold-install",
  "component-install",
  "block-install",
  "component-usage",
  "runtime-agnostic-message",
  "agent-endpoints",
  "agent-llms",
  "agent-mcp",
  "agent-markdown",
  "update-install",
  "skill-install",
] as const;

export type GuideCodeId = (typeof guideCodeIds)[number];

type GuideSectionCatalogEntry = {
  id: string;
  title: string;
  code?: GuideCodeId;
};

export const guideGroups = [
  { id: "start", title: "Start" },
  { id: "agents", title: "With your agent", parent: "reference" },
  { id: "theme", title: "Theme", parent: "reference" },
  { id: "maintain", title: "Maintain", parent: "reference" },
  { id: "why", title: "Why Control UI", parent: "reference" },
] as const satisfies readonly { id: string; title: string; parent?: "reference" }[];

export const referenceGroupTitle = "Reference";

export const referenceOverview = {
  id: "reference",
  name: referenceGroupTitle,
  summary: "Theme guides, the maintenance workflow, and the reasoning behind Control UI — everything beyond the install path.",
} as const;

export const legalPage = {
  id: "legal",
  name: "Legal",
  summary: "Who publishes Control UI, who hosts it, and what this site does with your data.",
} as const;

export type GuideGroupId = (typeof guideGroups)[number]["id"];

export const guideEntries = [
  {
    id: "create",
    kind: "Guide",
    group: "start",
    name: "Create app",
    summary:
      "Scaffold a Next.js app with every Control UI component installed as source you own, or hand the whole install to the coding agent already open in your project.",
    hiddenFromNav: true,
    sections: [
      { id: "command", title: "Create your app" },
      { id: "included", title: "What you get" },
    ],
  },
  {
    id: "get-started",
    kind: "Guide",
    group: "start",
    name: "Install",
    summary:
      "One command installs every component, kit, and template as source you own, with neutral light and dark defaults. The CSS entry is the only wiring you write.",
    sections: [
      { id: "install", title: "Install the components", code: "all-install" },
      { id: "items", title: "Install one item at a time", code: "component-install" },
      { id: "wire-css", title: "Wire the CSS" },
      { id: "verify", title: "Verify the install" },
      { id: "contract", title: "Own your theme" },
      { id: "package", title: "Or install the package" },
    ],
  },
  {
    id: "theming",
    kind: "Guide",
    group: "start",
    name: "Theme it",
    summary: "Pick the pack, re-value the token contract in one artifact, and check the contrast the components actually paint.",
    sections: [
      { id: "pack", title: "Start from the defaults" },
      { id: "document", title: "Paint the document, not just the body" },
      { id: "sidebar", title: "Let pages scroll with the window" },
      { id: "feedback", title: "Keep frequent feedback immediate" },
      { id: "artifact", title: "One artifact owns the theme" },
      { id: "contrast", title: "Contrast is part of the theme" },
      { id: "deeper", title: "Go deeper" },
    ],
  },
  {
    id: "build-a-screen",
    kind: "Guide",
    group: "start",
    name: "Build a screen",
    summary: "Render provider-owned messages with plain props and children. No intermediary message schema, no runtime coupling.",
    sections: [
      { id: "compose", title: "Compose your runtime", code: "component-usage" },
      { id: "props", title: "One prop convention" },
      { id: "contract", title: "The contract" },
    ],
  },
  {
    id: "create-a-skin",
    kind: "Guide",
    group: "theme",
    name: "Create a skin",
    summary:
      "Re-value the token contract over an installed pack, or own a full pack of three files, then reach the component knobs beneath.",
    sections: [
      { id: "lanes", title: "Start with the defaults" },
      { id: "override", title: "Re-value application tokens" },
      { id: "ramps", title: "Retint a color ramp" },
      { id: "pack", title: "Add an optional skin", code: "skin-scaffold-install" },
      { id: "knobs", title: "Go deeper with component knobs" },
    ],
  },
  {
    id: "foundations",
    kind: "Guide",
    group: "theme",
    name: "Foundations",
    summary:
      "Every foundation of the design system, rendered live in the active skin: color, type, surfaces, elevation, radius, sizing, motion, and focus.",
    layout: "wide",
    sections: [
      { id: "color", title: "Color" },
      { id: "typography", title: "Typography" },
      { id: "surfaces", title: "Surfaces and layers" },
      { id: "elevation", title: "Elevation" },
      { id: "radius", title: "Radius and corners" },
      { id: "sizing", title: "Sizing and density" },
      { id: "motion", title: "Motion" },
      { id: "focus", title: "Focus" },
    ],
  },
  {
    id: "theme-editor",
    kind: "Guide",
    group: "theme",
    name: "Theme editor",
    summary: "Edit theme tokens category by category and watch real components repaint as you go.",
    sections: [],
  },
  {
    id: "theme-accessibility",
    kind: "Guide",
    group: "theme",
    name: "Theme accessibility",
    summary: "Audit canonical theme colors plus rendered popup, badge, and active-tab states, then run the same checks from the CLI.",
    layout: "wide",
    sections: [],
  },
  {
    id: "update",
    kind: "Guide",
    group: "maintain",
    name: "Update & diff",
    summary: "Updating is a reinstall: the update manifest refreshes every installed source and never touches the three skin-owned files.",
    sections: [
      { id: "run", title: "Diff, then overwrite", code: "update-install" },
      { id: "after", title: "After the overwrite" },
      { id: "contract", title: "The contract" },
    ],
  },
  {
    id: "setup-prompt",
    kind: "Guide",
    group: "agents",
    name: "Setup prompt",
    summary:
      "One prompt that makes the agent already open in your project read the repository, install from the registry, wire the CSS, run the doctor, and design the theme with you.",
    sections: [
      { id: "prompt", title: "The prompt" },
      { id: "what", title: "What it does" },
      { id: "when", title: "When to use it" },
    ],
  },
  {
    id: "agent-skill",
    kind: "Guide",
    group: "agents",
    name: "Agent skill",
    summary:
      "The skill installed with every pack: the token contract and the working rules, refreshed by every update, so later sessions build without the prompt.",
    sections: [
      { id: "installed", title: "What gets installed" },
      { id: "commands", title: "The commands it reaches for" },
      { id: "install", title: "Install it on its own", code: "skill-install" },
    ],
  },
  {
    id: "agent-surface",
    kind: "Guide",
    group: "agents",
    name: "Machine docs",
    summary: "Inspect and install registry items through HTTP, MCP, shadcn manifests, markdown negotiation, and machine-readable docs.",
    sections: [
      { id: "envelope", title: "One registry, multiple interfaces" },
      { id: "endpoints", title: "HTTP API", code: "agent-endpoints" },
      { id: "mcp", title: "MCP server", code: "agent-mcp" },
      { id: "markdown", title: "Markdown for agents", code: "agent-markdown" },
      { id: "agent-docs", title: "Machine-readable docs", code: "agent-llms" },
    ],
  },
  {
    id: "overview",
    kind: "Guide",
    group: "why",
    name: "Why Control UI",
    summary: "An owned-source registry of components, kits, complete templates, and swappable skins.",
    sections: [
      { id: "why", title: "Why it exists" },
      { id: "model", title: "How it works" },
      { id: "css-first", title: "CSS-first by default" },
    ],
  },
  {
    id: "architecture",
    kind: "Guide",
    group: "why",
    name: "Architecture",
    summary: "Runtime ownership, skin layering, customization paths, and registry derivation.",
    sections: [
      { id: "layers", title: "Runtime and source ownership", code: "runtime-agnostic-message" },
      { id: "skins", title: "Skins over one component tree" },
      { id: "cascade", title: "The knob cascade" },
      { id: "anatomy", title: "Stable anatomy without runtime metadata" },
      { id: "skin-cost", title: "Keep the active skin sparse" },
      { id: "component-choices", title: "Alternatives, variants, and versions" },
      { id: "customization-ladder", title: "Choose the smallest customization surface" },
      { id: "registry", title: "Registry source of truth" },
    ],
  },
  {
    id: "lock-in",
    kind: "Guide",
    group: "why",
    name: "Lock-in",
    summary: "What you own at each layer, what stays proprietary, and what leaving costs — measured, not promised.",
    sections: [
      { id: "layers", title: "Five layers, measured" },
      { id: "exit", title: "What leaving costs" },
      { id: "continuity", title: "Continuity" },
    ],
  },
  {
    id: "shadcn-compatibility",
    kind: "Guide",
    group: "why",
    name: "shadcn compatibility",
    summary: "shadcn registry, token, and ownership conventions without writing to components/ui.",
    sections: [
      { id: "contract", title: "Compatible by contract" },
      { id: "tokens", title: "Bring an existing theme" },
    ],
  },
  {
    id: "control-ui-vs-shadcn-ui",
    kind: "Guide",
    group: "why",
    name: "Control UI vs shadcn/ui",
    summary:
      "Both ship open-source React source through the shadcn CLI. The difference starts after install: a typed knob contract, skins that re-value it wholesale, and every supported skin mode audited against WCAG AA on every commit.",
    sections: [
      { id: "short-answer", title: "The short answer" },
      { id: "side-by-side", title: "Side by side" },
      { id: "alignment", title: "Where they align" },
      { id: "differences", title: "Where they differ" },
      { id: "consistency", title: "Consistency that is checked, not assumed" },
      { id: "choose", title: "Which one to choose" },
    ],
    comparedApplications: [
      { name: "shadcn/ui", url: "https://ui.shadcn.com" },
      { name: "Control UI", url: "https://control-ui.dev" },
    ],
    faqs: [
      {
        question: "Is Control UI a replacement for shadcn/ui?",
        answer:
          "It can be. Control UI covers the classic app surface — forms, overlays, navigation, tables, sidebars, charts — so most projects could run on it alone; the carousel is the notable gap. It is a separate registry rather than a fork, following shadcn conventions of CLI install, owned source, and compatible token names, so running both side by side stays a first-class option.",
      },
      {
        question: "Should I use shadcn/ui instead of Control UI for a dashboard or SaaS console?",
        answer:
          "Not automatically. Both cover the components a dashboard needs, and Control UI adds a skin system and a contrast gate that re-checks every supported skin mode against WCAG AA on every commit. Pick shadcn/ui when you rely on its larger pool of community recipes, or when you need its carousel component today.",
      },
      {
        question: "Can I use Control UI and shadcn/ui components in the same project?",
        answer:
          "Yes. Both install as plain source under your own directories and share the core shadcn token vocabulary like --background and --primary. Neither writes into the other's files, so they coexist without coordination.",
      },
      {
        question: "Does Control UI require Tailwind CSS?",
        answer:
          "The docs app is built with Tailwind v4 and installed components are styled for it, but painting happens through CSS custom properties (--cui-* knobs and theme tokens). Any setup that serves those variables can host the components.",
      },
      {
        question: "How do licensing and ownership differ?",
        answer:
          "Both are MIT-licensed open source. Both copy source into your repository instead of shipping a versioned dependency package, so you own and edit every installed line either way.",
      },
    ],
  },
  {
    id: "best-react-component-libraries-for-ai-interfaces",
    kind: "Guide",
    group: "why",
    name: "Best React component libraries for AI interfaces",
    summary:
      "Eight production options compared by ownership model, theming system, and agent-specific surfaces — from shadcn/ui and AI Elements to MUI to Control UI.",
    sections: [
      { id: "criteria", title: "How we evaluated" },
      { id: "shadcn-ui", title: "shadcn/ui" },
      { id: "assistant-ui", title: "assistant-ui" },
      { id: "ai-elements", title: "Vercel AI Elements" },
      { id: "prompt-kit", title: "prompt-kit" },
      { id: "material-ui", title: "Material UI (MUI)" },
      { id: "ant-design", title: "Ant Design" },
      { id: "chakra-ui", title: "Chakra UI" },
      { id: "control-ui", title: "Control UI" },
      { id: "summary-table", title: "Summary table" },
      { id: "recommendation", title: "Which one for your product" },
    ],
    comparedApplications: [
      { name: "shadcn/ui", url: "https://ui.shadcn.com" },
      { name: "assistant-ui", url: "https://www.assistant-ui.com" },
      { name: "AI Elements", url: "https://ai-sdk.dev/elements" },
      { name: "prompt-kit", url: "https://www.prompt-kit.com" },
      { name: "Material UI", url: "https://mui.com/material-ui/" },
      { name: "Ant Design", url: "https://ant.design" },
      { name: "Chakra UI", url: "https://chakra-ui.com" },
      { name: "Control UI", url: "https://control-ui.dev" },
    ],
    faqs: [
      {
        question: "What is the best React component library for AI chat interfaces?",
        answer:
          "For owned-source agent interfaces, Control UI ships chat, composer, activity, and context surfaces with swappable skins and no runtime coupling. For general apps adding one chat panel, assistant-ui offers ready-made primitives wired to popular AI SDK runtimes.",
      },
      {
        question: "Are these React component libraries free?",
        answer:
          "All eight profiled libraries are MIT-licensed open source and free for commercial use. They differ in what ships after install: versioned npm packages (MUI, Ant Design, Chakra) versus source copied into your repository (shadcn/ui, assistant-ui, AI Elements, prompt-kit, Control UI).",
      },
      {
        question: "What makes a component library suitable for AI products?",
        answer:
          "Streaming-friendly message and activity surfaces, token-level theming so generated UI matches brand constraints, and runtime independence — the UI must not hard-wire one model provider, transport, or store lifecycle.",
      },
    ],
  },
  {
    id: "components-missing-from-shadcn-ui",
    kind: "Guide",
    group: "why",
    name: "Components missing from shadcn/ui",
    summary:
      "Color picker, tree view, file explorer, phone input, code diff: React components shadcn/ui does not ship, installed with the shadcn CLI.",
    sections: [
      { id: "short-answer", title: "The short answer", code: "component-install" },
      { id: "pickers-inputs", title: "Pickers and inputs" },
      { id: "structure-navigation", title: "Structure and navigation" },
      { id: "content-code", title: "Content and code" },
      { id: "canvas-graphs", title: "Canvas and graphs" },
      { id: "effects-feedback", title: "Effects and feedback" },
      { id: "audio", title: "Audio" },
      { id: "templates", title: "Templates" },
      { id: "ai-agent", title: "AI and agent surfaces" },
      { id: "not-listed", title: "Left off this list" },
    ],
    comparedApplications: [
      { name: "shadcn/ui", url: "https://ui.shadcn.com" },
      { name: "Control UI", url: "https://control-ui.dev" },
    ],
    faqs: [
      {
        question: "Does shadcn/ui have a color picker?",
        answer:
          "No. As of October 2026 the shadcn/ui component list has no color picker, emoji picker, or icon picker. Control UI ships all three as installable source: the color picker covers formats, presets, contrast helpers, and a gradient editor.",
      },
      {
        question: "Does shadcn/ui have a tree view or file explorer?",
        answer:
          "No, not as of October 2026. Control UI has a Tree component with roving keyboard navigation and single or multi selection, and a File explorer template with locations, search, resizable columns, breadcrumbs, and a preview.",
      },
      {
        question: "Can I install these with the shadcn CLI?",
        answer:
          "Yes. Every item is a shadcn registry item, so npx shadcn@latest add with the Control UI registry URL copies the source into your project like any shadcn component.",
      },
      {
        question: "Do they overwrite components/ui?",
        answer:
          "No. Control UI installs into components/control-ui/*. Your existing components/ui/* files stay untouched, and both sets read the same core token names such as --background and --primary.",
      },
      {
        question: "Does shadcn/ui have chat components now?",
        answer:
          "Yes, basic ones. As of October 2026 shadcn/ui lists message, bubble, attachment, message-scroller, questionnaire, and marker. Control UI adds the agent parts around them: a composer with mention menus, agent activity, context-window usage, task progress, inline citations, and a conversation minimap.",
      },
    ],
  },
] as const satisfies readonly {
  id: string;
  kind: "Guide";
  group: GuideGroupId;
  name: string;
  summary: string;
  layout?: "default" | "wide";
  hiddenFromNav?: true;
  sections: readonly GuideSectionCatalogEntry[];
  comparedApplications?: readonly { name: string; url: string }[];
  faqs?: readonly { question: string; answer: string }[];
}[];
