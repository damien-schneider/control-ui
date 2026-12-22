import type { BlockId, ComponentId, KitId, UtilId } from "@/app/(features)/model/types";

export type KitChoiceKind = "alternative" | "variant";

export const componentPreviewKey = (componentId: ComponentId) => `component/${componentId}`;

export const componentExamplePreviewKey = (componentId: ComponentId, exampleId: string) => `component/${componentId}/${exampleId}`;

export const kitPreviewKey = (kitId: KitId) => `kit/${kitId}`;

export const kitChoicePreviewKey = (kitId: KitId, kind: KitChoiceKind, choiceId: string) => `kit/${kitId}/${kind}/${choiceId}`;

export const kitExamplePreviewKey = (kitId: KitId, exampleId: string) => `kit/${kitId}/${exampleId}`;

export const blockPreviewKey = (blockId: BlockId) => `block/${blockId}`;

export const utilPreviewKey = (utilId: UtilId) => `util/${utilId}`;
