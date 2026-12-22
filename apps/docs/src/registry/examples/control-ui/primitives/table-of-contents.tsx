"use client";

import { ScrollArea } from "@/components/control-ui/ui/scroll-area";
import type { TocItem } from "@/components/control-ui/ui/table-of-contents";
import { TableOfContents } from "@/components/control-ui/ui/table-of-contents";
import { Heading, Text } from "@/components/control-ui/ui/typography";

type ExampleSection = Omit<TocItem, "children" | "level"> & {
  body: string;
  level: 2 | 3 | 4;
  children?: ExampleSection[];
};

const sections = [
  {
    href: "#toc-example-installation",
    label: "Installation",
    level: 2,
    body: "Add the component with the registry CLI, or copy the source when the project keeps its own primitives.",
    children: [
      {
        href: "#toc-example-prerequisites",
        label: "Prerequisites",
        level: 3,
        body: "The project needs Tailwind CSS v4 and the shared theme tokens before any component renders correctly.",
      },
      {
        href: "#toc-example-steps",
        label: "Installation steps",
        level: 3,
        body: "Run the install command, import the recipe stylesheet once, and wrap the app in a skin.",
      },
    ],
  },
  {
    href: "#toc-example-configuration",
    label: "Configuration",
    level: 2,
    body: "Every visual decision is a knob, so a skin can restyle the component without touching its markup.",
    children: [
      {
        href: "#toc-example-knobs",
        label: "Knobs",
        level: 3,
        body: "Knobs are registered custom properties with typed initial values and inheritance.",
        children: [
          {
            href: "#toc-example-colors",
            label: "Colors",
            level: 4,
            body: "Author colors in oklch and derive states with relative color syntax.",
          },
          {
            href: "#toc-example-motion",
            label: "Motion",
            level: 4,
            body: "Durations come from shared tokens, so reduced-motion settings apply everywhere at once.",
          },
        ],
      },
      {
        href: "#toc-example-skins",
        label: "Skins",
        level: 3,
        body: "A skin groups knob values under a data attribute and can be swapped at runtime.",
      },
    ],
  },
  {
    href: "#toc-example-usage",
    label: "Usage",
    level: 2,
    body: "Pass items whose hrefs match the heading IDs in the document; the navigation tracks them while scrolling.",
    children: [
      {
        href: "#toc-example-indicator",
        label: "Custom indicator",
        level: 3,
        body: "Any node passed as indicator travels along the rail to the section being read.",
      },
    ],
  },
] satisfies ExampleSection[];

export function PrimitiveTableOfContentsExample() {
  return (
    <div className="@container w-full max-w-4xl">
      <div className="grid gap-5 @md:grid-cols-2 @3xl:grid-cols-[minmax(0,1fr)_12rem_12rem]">
        <article className="min-w-0 rounded-xl border bg-background @md:col-span-full @3xl:col-span-1">
          <ScrollArea aria-label="Component guide" lockAxis="x" className="h-72 @3xl:h-96" viewportClassName="scroll-smooth">
            <div className="p-5">
              {sections.map((section) => (
                <PreviewSection key={section.href} section={section} />
              ))}
            </div>
          </ScrollArea>
        </article>
        <TableOfContents items={sections} label="Range" className="static h-fit min-w-0 @max-md:hidden" />
        <TableOfContents
          items={sections}
          label="Progress"
          variant="progress"
          indicator={<span className="size-2.5 rounded-full border-2 border-current bg-background" />}
          className="static h-fit min-w-0"
        />
      </div>
    </div>
  );
}

function PreviewSection({ section }: { section: ExampleSection }) {
  return (
    <section id={section.href.slice(1)} className="scroll-mt-4 pb-8 last:pb-24">
      <Heading level={section.level}>{section.label}</Heading>
      <Text as="p" tone="muted" className="mt-2">
        {section.body}
      </Text>
      {section.children ? (
        <div className={section.level === 2 ? "mt-6 grid gap-5" : "mt-4 grid gap-4"}>
          {section.children.map((child) => (
            <PreviewSection key={child.href} section={child} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
