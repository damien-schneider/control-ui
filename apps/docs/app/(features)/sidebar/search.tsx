"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRouter } from "next/navigation";
import { createContext, type ReactNode, use, useCallback, useEffect, useState } from "react";
import { IntentLink } from "@/app/(features)/client/intent-link";
import { useIsHydrated } from "@/app/(features)/client/setup-preference";
import { StatusBadge } from "@/app/(features)/components/status";
import type { SearchItem } from "@/app/(features)/model/types";
import { matchSearchItems } from "@/app/(features)/registry-api/search";
import { Badge } from "@/components/control-ui/ui/badge";
import { Button, ButtonLink } from "@/components/control-ui/ui/button";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/control-ui/ui/command";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/control-ui/ui/empty";
import { Text } from "@/components/control-ui/ui/typography";
import { useCloseMobileSidebar } from "./use-close-mobile-sidebar";

const searchKindLabels: Partial<Record<SearchItem["kind"], string>> = { Block: "Template" };

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
}

const DocsSearchContext = createContext<(() => void) | undefined>(undefined);

// Every keystroke lists the whole catalog again. The browser skips the text of the results out of view, and the two line heights hold its place.
const resultTextClasses =
  "min-w-0 flex-1 [content-visibility:auto] [contain-intrinsic-block-size:auto_calc(var(--text-body)*var(--text-body--line-height)+var(--text-label)*var(--text-label--line-height))]";

function DocsSearchResult({ item, onSelect }: { item: SearchItem; onSelect: (item: SearchItem) => void }) {
  return (
    <CommandItem value={item.id} onSelect={() => onSelect(item)}>
      <div className={resultTextClasses}>
        <Text as="div" weight="medium" className="truncate">
          {item.name}
        </Text>
        <Text as="div" size="label" tone="muted" className="truncate">
          {item.summary}
        </Text>
      </div>
      {item.status ? <StatusBadge status={item.status} compact /> : null}
      <Badge variant="outline" size="sm">
        {searchKindLabels[item.kind] ?? item.kind}
      </Badge>
    </CommandItem>
  );
}

export function DocsSearchTrigger({ className }: { className?: string }) {
  const openSearch = use(DocsSearchContext);
  if (!openSearch) throw new Error("DocsSearchTrigger must render inside DocsSearchProvider.");
  const searchShortcut = !useIsHydrated() || navigator.userAgent.includes("Mac") ? "⌘K" : "Ctrl K";

  return (
    <Button
      variant="ghost"
      size="sm"
      iconOnly
      aria-label="Search documentation"
      title={`Search documentation (${searchShortcut})`}
      aria-keyshortcuts="Meta+K Control+K /"
      onClick={openSearch}
      data-docs-sidebar-search=""
      className={className}
    >
      <HugeiconsIcon aria-hidden icon={Search01Icon} size={16} strokeWidth={1.7} />
    </Button>
  );
}

// The mobile sidebar unmounts with its sheet, so the dialog and its shortcut live in the shell instead of the header.
export function DocsSearchProvider({ items, onNavigate, children }: { items: SearchItem[]; onNavigate?: () => void; children: ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const guideItems = items.filter((item) => item.kind === "Guide");
  const skillItems = items.filter((item) => item.kind === "Skill");
  const skinItems = items.filter((item) => item.kind === "Skin");
  const componentItems = items.filter((item) => item.kind === "Component");
  const kitItems = items.filter((item) => item.kind === "Kit");
  const supportItems = items.filter((item) => item.kind === "Hook" || item.kind === "Util");
  const blockItems = items.filter((item) => item.kind === "Block");
  const searchResults = query.trim() ? matchSearchItems(items, query) : null;

  const openSearch = useCallback(() => {
    if (!open) setQuery("");
    setOpen(true);
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const isCommandK = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
      const isSlash = event.key === "/" && !isTypingTarget(event.target);
      if (!isCommandK && !isSlash) return;
      event.preventDefault();
      openSearch();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  function changeOpen(nextOpen: boolean) {
    if (nextOpen && !open) setQuery("");
    setOpen(nextOpen);
  }

  function openItem(item: SearchItem) {
    changeOpen(false);
    router.push(item.href);
    onNavigate?.();
  }

  function leaveForCatalog() {
    changeOpen(false);
    onNavigate?.();
  }

  function renderItem(item: SearchItem) {
    return <DocsSearchResult key={item.id} item={item} onSelect={openItem} />;
  }

  return (
    <DocsSearchContext value={openSearch}>
      {children}
      <CommandDialog
        open={open}
        onOpenChange={changeOpen}
        title="Search documentation"
        description="Search guides, components, kits, and templates."
        commandProps={{ shouldFilter: false }}
      >
        <CommandInput value={query} onValueChange={setQuery} aria-label="Search documentation" placeholder="Search documentation…" />
        <CommandList>
          <CommandEmpty>
            <Empty>
              <EmptyHeader>
                <EmptyMedia>
                  <HugeiconsIcon aria-hidden icon={Search01Icon} strokeWidth={1.7} />
                </EmptyMedia>
                <EmptyTitle>No matches for “{query.trim()}”</EmptyTitle>
                <EmptyDescription>Try a shorter term, or browse every component in the catalog.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <ButtonLink render={<IntentLink href="/components" onClick={leaveForCatalog} />} variant="surface" size="sm">
                  Browse components
                </ButtonLink>
              </EmptyContent>
            </Empty>
          </CommandEmpty>
          {searchResults ? (
            <CommandGroup>{searchResults.map(renderItem)}</CommandGroup>
          ) : (
            <>
              <CommandGroup heading="Guides">{guideItems.map(renderItem)}</CommandGroup>
              <CommandGroup heading="Skins">{skinItems.map(renderItem)}</CommandGroup>
              <CommandGroup heading="Practices">{skillItems.map(renderItem)}</CommandGroup>
              <CommandGroup heading="Components">{componentItems.map(renderItem)}</CommandGroup>
              <CommandGroup heading="Kits">{kitItems.map(renderItem)}</CommandGroup>
              <CommandGroup heading="Support files">{supportItems.map(renderItem)}</CommandGroup>
              <CommandGroup heading="Templates">{blockItems.map(renderItem)}</CommandGroup>
            </>
          )}
        </CommandList>
      </CommandDialog>
    </DocsSearchContext>
  );
}

export function DocsSidebarSearchProvider({ items, children }: { items: SearchItem[]; children: ReactNode }) {
  const closeMobileSidebar = useCloseMobileSidebar();

  return (
    <DocsSearchProvider items={items} onNavigate={closeMobileSidebar}>
      {children}
    </DocsSearchProvider>
  );
}
