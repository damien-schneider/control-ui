"use client";

import { Activity, type ComponentType, createContext, type LazyExoticComponent, lazy, type ReactNode, Suspense, use } from "react";
import type { IntegrationPreviewProps, PreviewLoader } from "@/app/(features)/catalog/shared";
import type { CatalogGalleryItem, TemplateGalleryItem } from "@/app/(features)/model/catalog-gallery";
import type { BlockId, ComponentId, IntegrationId, KitId, UtilId } from "@/app/(features)/model/types";
import { Skeleton } from "@/components/control-ui/ui/skeleton";
import {
  blockPreviewKey,
  componentExamplePreviewKey,
  componentPreviewKey,
  type KitChoiceKind,
  kitChoicePreviewKey,
  kitExamplePreviewKey,
  kitPreviewKey,
  utilPreviewKey,
} from "./preview-keys";

type PreviewComponent = ComponentType<IntegrationPreviewProps>;

export type PreviewLoaders = Readonly<Record<string, PreviewLoader>>;

export type PagePreviewLoaders = {
  /** Server-rendered with the page, and hydrated in place once their code has loaded. */
  initial: PreviewLoaders;
  onDemand?: PreviewLoaders;
};

const previewFallback = <Skeleton data-preview-loading="" className="min-h-40 w-full self-stretch" />;

const loadingPreviews = new Map<PreviewLoader, Promise<PreviewComponent>>();
const lazyPreviews = new Map<PreviewLoader, LazyExoticComponent<PreviewComponent>>();

function loadPreview(load: PreviewLoader) {
  const loading = loadingPreviews.get(load) ?? load().then((module) => module.default);
  loadingPreviews.set(load, loading);
  return loading;
}

function lazyPreview(load: PreviewLoader) {
  const Preview = lazyPreviews.get(load) ?? lazy(load);
  lazyPreviews.set(load, Preview);
  return Preview;
}

const PagePreviews = createContext<PagePreviewLoaders>({ initial: {} });

export function PagePreviewsProvider({ previews, children }: { previews: PagePreviewLoaders; children: ReactNode }) {
  return <PagePreviews value={previews}>{children}</PagePreviews>;
}

function SuspendedPreview({ Example, integration }: { Example: PreviewComponent; integration?: IntegrationId }) {
  return (
    <Suspense fallback={previewFallback}>
      <Example integration={integration} />
    </Suspense>
  );
}

function InitialPreview({ load, integration }: { load: PreviewLoader; integration?: IntegrationId }) {
  return <SuspendedPreview Example={use(loadPreview(load))} integration={integration} />;
}

function PagePreview({ previewKey, integration }: { previewKey: string; integration?: IntegrationId }) {
  const { initial, onDemand } = use(PagePreviews);
  const isInitial = Object.hasOwn(initial, previewKey);
  const load = isInitial ? initial[previewKey] : onDemand?.[previewKey];
  if (!load) throw new Error(`${previewKey} is missing from the previews this page passes to PagePreviewsProvider.`);
  if (!isInitial) return <SuspendedPreview Example={lazyPreview(load)} integration={integration} />;

  // Activity has no fallback: the server-rendered example stays on screen, and only it waits for its code, not the page.
  return (
    <Activity>
      <InitialPreview load={load} integration={integration} />
    </Activity>
  );
}

export function KitPreview({ kitId, integration }: { kitId: KitId; integration: IntegrationId }) {
  return <PagePreview previewKey={kitPreviewKey(kitId)} integration={integration} />;
}

export function KitChoicePreview({
  kitId,
  choiceId,
  kind,
  integration,
}: {
  kitId: KitId;
  choiceId: string;
  kind: KitChoiceKind;
  integration: IntegrationId;
}) {
  return <PagePreview previewKey={kitChoicePreviewKey(kitId, kind, choiceId)} integration={integration} />;
}

export function BlockPreview({ blockId, integration }: { blockId: BlockId; integration: IntegrationId }) {
  return <PagePreview previewKey={blockPreviewKey(blockId)} integration={integration} />;
}

export function UtilPreview({ utilId }: { utilId: UtilId }) {
  return <PagePreview previewKey={utilPreviewKey(utilId)} />;
}

export function ComponentPreview({ componentId }: { componentId: ComponentId }) {
  return <PagePreview previewKey={componentPreviewKey(componentId)} />;
}

export function KitExamplePreview({ kitId, exampleId }: { kitId: KitId; exampleId: string }) {
  return <PagePreview previewKey={kitExamplePreviewKey(kitId, exampleId)} />;
}

export function ComponentExamplePreview({ componentId, exampleId }: { componentId: ComponentId; exampleId: string }) {
  return <PagePreview previewKey={componentExamplePreviewKey(componentId, exampleId)} />;
}

export function GalleryItemPreview({ item, integration }: { item: CatalogGalleryItem | TemplateGalleryItem; integration: IntegrationId }) {
  return <SuspendedPreview Example={lazyPreview(item.loadPreview)} integration={item.kind === "component" ? undefined : integration} />;
}
