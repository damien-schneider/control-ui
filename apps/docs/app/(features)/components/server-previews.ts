import "server-only";

import { stageSceneId } from "@/app/(features)/home/stage-scene";
import type { BlockId, ComponentId, ExtensionId, KitId, UtilId } from "@/app/(features)/model/types";
import { extensionDemoComponentId } from "@/app/(features)/page-templates/extension-demo-ids";
import { themePreviewSections } from "@/components/theme-drawer/preview-sections";
import { SKIN_CATEGORY, type ThemeCategoryId } from "@/components/theme-drawer/theme-categories";
import {
  blockPreviewTarget,
  componentExampleIds,
  componentExamplePreviewTarget,
  componentPreviewTarget,
  kitChoicePreviewTarget,
  kitChoices,
  kitExampleIds,
  kitExamplePreviewTarget,
  kitPreviewTarget,
  type PreviewTarget,
  utilPreviewTarget,
} from "./preview-targets";
import type { PagePreviewLoaders, PreviewLoaders } from "./previews";

function loadersFor(targets: readonly (PreviewTarget | undefined)[]): PreviewLoaders {
  return Object.fromEntries(targets.flatMap((target) => (target ? [[target.key, target.preview.load]] : [])));
}

function extensionDemoTargets(extensionIds: readonly ExtensionId[]) {
  return extensionIds.map((extensionId) => {
    const componentId = extensionDemoComponentId(extensionId);
    return componentId ? componentPreviewTarget(componentId) : undefined;
  });
}

export function componentPagePreviews(componentId: ComponentId, extensionIds: readonly ExtensionId[]): PagePreviewLoaders {
  const initial = loadersFor([
    componentPreviewTarget(componentId),
    ...componentExampleIds(componentId).map((exampleId) => componentExamplePreviewTarget(componentId, exampleId)),
    ...extensionDemoTargets(extensionIds),
  ]);
  return { initial };
}

export function kitPagePreviews(kitId: KitId, extensionIds: readonly ExtensionId[]): PagePreviewLoaders {
  const [defaultChoice, ...otherChoices] = kitChoices(kitId).map((choice) => kitChoicePreviewTarget(kitId, choice.kind, choice.id));
  const initial = loadersFor([
    defaultChoice ?? kitPreviewTarget(kitId),
    ...kitExampleIds(kitId).map((exampleId) => kitExamplePreviewTarget(kitId, exampleId)),
    ...extensionDemoTargets(extensionIds),
  ]);
  return { initial, onDemand: loadersFor(otherChoices) };
}

export function templatePagePreviews(blockId: BlockId): PagePreviewLoaders {
  return { initial: loadersFor([blockPreviewTarget(blockId)]) };
}

export function utilPagePreviews(utilId: UtilId): PagePreviewLoaders {
  return { initial: loadersFor([utilPreviewTarget(utilId)]) };
}

export function extensionPagePreviews(extensionId: ExtensionId): PagePreviewLoaders {
  return { initial: loadersFor(extensionDemoTargets([extensionId])) };
}

export function homePreviews(): PagePreviewLoaders {
  return { initial: loadersFor([blockPreviewTarget(stageSceneId)]) };
}

export function themeEditorPreviews(category: ThemeCategoryId = SKIN_CATEGORY): PagePreviewLoaders {
  const initial = loadersFor(
    themePreviewSections(category).map((section) => {
      if (section.kind === "component") return componentPreviewTarget(section.componentId);
      if (section.kind === "application") return blockPreviewTarget(section.blockId);
      return undefined;
    }),
  );
  return { initial };
}
