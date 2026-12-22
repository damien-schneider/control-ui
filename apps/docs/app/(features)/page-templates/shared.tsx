"use client";

import { Fragment, type ReactNode } from "react";
import { IntentLink } from "@/app/(features)/client/intent-link";
import { CodeBlock, CommandBlock } from "@/app/(features)/components/source";
import { StatusBadge } from "@/app/(features)/components/status";
import type { Composition, DocsRegistryDependency, DocsStatus, SourceFile } from "@/app/(features)/model/types";
import { Badge } from "@/components/control-ui/ui/badge";
import { ButtonLink } from "@/components/control-ui/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/control-ui/ui/item";
import { Heading, Text } from "@/components/control-ui/ui/typography";

import { CompositionTree } from "./composition-tree";

export function PageHeader({
  label,
  title,
  summary,
  status,
  focusOnMount,
  actions,
}: {
  label: string;
  title: string;
  summary?: string;
  status?: DocsStatus;
  focusOnMount?: boolean;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        <Text as="div" size="caption" weight="medium" tone="muted">
          {label}
        </Text>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Heading
            level={1}
            size="display"
            ref={focusOnMount ? focusHeading : undefined}
            tabIndex={focusOnMount ? -1 : undefined}
            className="min-w-0"
          >
            <Breakable text={title} boundary={WORD_START} />
          </Heading>
          {status ? <StatusBadge status={status} /> : null}
        </div>
        {summary ? (
          <Text as="p" size="body-lg" tone="muted" className="mt-3 max-w-2xl text-pretty">
            {summary}
          </Text>
        ) : null}
      </div>
      {actions}
    </div>
  );
}

const WORD_START = /(?<=[a-z])(?=[A-Z])/;
const AFTER_SLASH = /(?<=\/)/;

/** Lets text without spaces wrap at `boundary` where a line is too short for it: a component name between its words, a path after a slash. */
function Breakable({ text, boundary }: { text: string; boundary: RegExp }) {
  return text.split(boundary).map((piece, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the pieces of one string never reorder, and a path can repeat one.
    <Fragment key={index}>
      {index === 0 ? null : <wbr />}
      {piece}
    </Fragment>
  ));
}

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus();
}

export function SectionStack({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className ? `grid min-w-0 gap-[var(--docs-section-gap)] ${className}` : "grid min-w-0 gap-[var(--docs-section-gap)]"}>
      {children}
    </div>
  );
}

export function SectionTitle({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-3">
      <Heading level={2}>{title}</Heading>
      {description ? (
        <Text as="p" tone="muted" className="mt-1 text-pretty">
          {description}
        </Text>
      ) : null}
    </div>
  );
}

export function SectionCode({
  id,
  title,
  description,
  code,
  controls,
}: {
  id: string;
  title: string;
  description?: string;
  code: string;
  controls?: ReactNode;
}) {
  return (
    <section id={id} className="min-w-0 scroll-mt-20">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionTitle title={title} description={description} />
        {controls ? <div className="mb-3">{controls}</div> : null}
      </div>
      <CodeBlock code={code} />
    </section>
  );
}

export function CompositionSection({ items }: { items: Composition }) {
  return (
    <section id="composition" className="min-w-0 scroll-mt-20">
      <SectionTitle title="Composition" />
      <div className="grid min-w-0 gap-12">
        {items.map((item) => (
          <div key={item.title} className="min-w-0">
            <Heading level={3} size="body" tone="muted">
              {item.title}
            </Heading>
            {item.description ? (
              <Text as="p" size="label" tone="muted" className="mt-2 text-pretty">
                {item.description}
              </Text>
            ) : null}
            <div className="mt-6 min-w-0">
              <CompositionTree label={`${item.title} composition tree`} tree={item.tree} ownParts={item.ownParts} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DependencySection({
  files = [],
  dependencies = [],
  id = "dependencies",
  title = "Dependencies",
  description,
  installCommand,
  usage,
}: {
  files?: SourceFile[];
  dependencies?: DocsRegistryDependency[];
  id?: string;
  title?: string;
  description?: string;
  installCommand?: string;
  usage?: { description: string; code: string };
}) {
  if (files.length === 0 && dependencies.length === 0) return null;

  return (
    <section id={id} className="min-w-0 scroll-mt-20">
      <SectionTitle title={title} description={description} />
      <ItemGroup role="group" className="gap-2">
        {files.map((file) => (
          <DependencyRow key={file.path} name={file.label} detail={file.path} kind={supportFileLabel(file)} />
        ))}
        {dependencies.map((dependency) => (
          <DependencyRow
            key={dependency.registryKind}
            name={dependency.name}
            detail={dependency.registryKind}
            kind={dependency.kind}
            href={dependency.href}
          />
        ))}
      </ItemGroup>
      {installCommand ? (
        <div className="mt-3 grid min-w-0 gap-2">
          <CommandBlock label="Registry command" command={installCommand} />
        </div>
      ) : null}
      {usage ? (
        <div className="mt-4 min-w-0">
          <Text as="p" tone="muted" className="mb-3">
            {usage.description}
          </Text>
          <CodeBlock code={usage.code} />
        </div>
      ) : null}
    </section>
  );
}

export function RegistryDependencyReferences({ dependencies }: { dependencies: DocsRegistryDependency[] }) {
  return <DependencySection id="library-dependencies" title="Library dependencies" dependencies={dependencies} />;
}

function DependencyRow({ name, detail, kind, href }: { name: string; detail: string; kind: string; href?: string }) {
  return (
    <Item variant="outline" render={href ? <IntentLink href={href} /> : undefined} className="min-w-0">
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
        <ItemDescription className="line-clamp-none">
          <Text as="code" mono>
            <Breakable text={detail} boundary={AFTER_SLASH} />
          </Text>
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Badge variant="outline" size="sm">
          {kind}
        </Badge>
      </ItemActions>
    </Item>
  );
}

function supportFileLabel(file: SourceFile) {
  if (file.slot === "hook") return "Hook";
  if (file.slot === "util") return "Util";
  if (file.slot === "skin-control") return "Skin";
  if (file.slot === "skin-plugin") return "Extension";
  if (file.slot === "effect-helper" || file.slot === "effect-css") return "Effect";
  if (file.slot === "shiki-helper") return "Helper";
  return "Support";
}

export function InstallPanel({
  commands,
  manifestHref,
  subtitle,
  children,
}: {
  commands: Array<{ label: string; value: string }>;
  manifestHref: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section id="install" className="min-w-0 scroll-mt-20">
      <SectionTitle title="Installation" description={subtitle} />
      {children ? (
        <Text as="p" tone="muted" className="mb-3">
          {children}
        </Text>
      ) : null}
      <div className="grid min-w-0 gap-2">
        {commands.map((command) => (
          <CommandBlock key={command.label} label={command.label} command={command.value} />
        ))}
      </div>
      <ButtonLink href={manifestHref} target="_blank" rel="noreferrer" variant="surface" size="sm" className="mt-3">
        See registry manifest
      </ButtonLink>
    </section>
  );
}
