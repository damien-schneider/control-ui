import type { PracticeSkillId, SkillConcern, SkillConcernId } from "@control-ui/skills";
import type { blockEntries } from "@/app/(features)/catalog/blocks";
import type { CatalogCategoryId } from "@/app/(features)/catalog/categories";
import type { componentEntries } from "@/app/(features)/catalog/components";
import type { CatalogCompositionExample } from "@/app/(features)/catalog/compositions/types";
import type { extensionEntries } from "@/app/(features)/catalog/extensions";
import type { GuideCodeId, GuideGroupId, guideEntries } from "@/app/(features)/catalog/guides";
import type { hookEntries, utilEntries } from "@/app/(features)/catalog/hooks-utils";
import type { kitEntries } from "@/app/(features)/catalog/kits";
import type { CatalogOverviewId } from "@/app/(features)/catalog/overviews";
import type { CatalogStatus, integrationIds, PreviewLayout, registryKindIds } from "@/app/(features)/catalog/shared";
import type { CatalogSkinKind, skinMetas } from "@/app/(features)/catalog/skins";
import type { TemplateKindId } from "@/app/(features)/catalog/template-kinds";

export type GuideId = (typeof guideEntries)[number]["id"];
export type KitId = (typeof kitEntries)[number]["id"];
export type BlockId = (typeof blockEntries)[number]["id"];
export type ComponentId = (typeof componentEntries)[number]["id"];
export type HookId = (typeof hookEntries)[number]["id"];
export type UtilId = (typeof utilEntries)[number]["id"];
export type ExtensionId = (typeof extensionEntries)[number]["id"];
export type SkillId = PracticeSkillId;
export type PageId = GuideId | KitId | BlockId | ComponentId | HookId | UtilId | ExtensionId | SkillId;
export type SkinMetaId = (typeof skinMetas)[number]["id"];
export type ActivePageId = PageId | SkinMetaId | CatalogOverviewId | "skins" | "reference";
export type IntegrationId = (typeof integrationIds)[number];
export type RegistryKindId = (typeof registryKindIds)[number];
// `undefined` = stable
export type DocsStatus = CatalogStatus;

export type DocsSkinMeta = {
  id: SkinMetaId;
  label: string;
  kind: CatalogSkinKind;
  description: string;
  docsOnly?: boolean;
  packManifestPath?: string;
};

// `files` is empty for docsOnly skin, which ships no installable pack
export type DocsSkinPage = {
  id: SkinMetaId;
  label: string;
  kind: CatalogSkinKind;
  description: string;
  docsOnly: boolean;
  packManifestPath?: string;
  files: SourceFile[];
};

export type SearchItem = {
  id: ActivePageId;
  name: string;
  kind: "Guide" | "Skill" | "Component" | "Kit" | "Block" | "Hook" | "Util" | "Extension" | "Skin";
  summary: string;
  href: string;
  status?: DocsStatus;
};

export type SourceFile = {
  label: string;
  path: string;
  code: string;
  slot?: string;
  shared?: boolean;
};

export type DocsRegistryDependency = {
  registryKind: RegistryKindId;
  name: string;
  kind: "Component" | "Kit" | "Block" | "Extension";
  href: string;
};

export type DocsComponentExample = {
  id: string;
  title: string;
  description?: string;
  source: SourceFile;
  previewClassName?: string;
  previewLayout?: PreviewLayout;
};

export type CompositionExample = CatalogCompositionExample & {
  ownParts?: readonly string[];
};

export type Composition = readonly [CompositionExample, ...CompositionExample[]];

export type DocsKnob = { name: string; syntax: string; defaultValue: string };
export type DocsKnobFamily = { id: string; href?: string; knobs: DocsKnob[] };

export type DocsComponent = {
  id: ComponentId;
  category: CatalogCategoryId;
  name: string;
  summary: string;
  status?: DocsStatus;
  previewClassName?: string;
  previewLayout?: PreviewLayout;
  previewDescription?: string;
  // library-original component has no shadcn equivalent
  shadcnDocsUrl?: string;
  registry: {
    target: string;
    example: SourceFile;
    examples?: DocsComponentExample[];
    source: SourceFile;
    supportFiles?: SourceFile[];
    composition: Composition;
    registryKind: RegistryKindId;
    registryDependencies: DocsRegistryDependency[];
    knobs: DocsKnobFamily[];
  };
};

export type DocsHook = {
  id: HookId;
  name: string;
  summary: string;
  target: string;
  install: string;
  source: SourceFile;
  references?: { label: string; href: string }[];
};

export type DocsUtil = {
  id: UtilId;
  name: string;
  summary: string;
  target: string;
  source: SourceFile;
  // defaults to "every Control UI component"
  install?: string;
  hasPreview?: boolean;
};

// attach "root" mounts once above its targets and finds them by anatomy; "anchored" waits for skin.config to fill component's named adornment anchor
export type DocsExtension = {
  id: ExtensionId;
  name: string;
  summary: string;
  status?: DocsStatus;
  attach: "root" | "anchored";
  /** For anchored extensions: SkinAdornmentContexts anchor item fills. */
  anchor?: string;
  target: string;
  registryKind: RegistryKindId;
  activation: { description: string; code: string };
  /** Kit or component pages whose "Available extensions" panel offers this item. */
  appliesTo?: (KitId | ComponentId)[];
  source: SourceFile;
  supportFiles?: SourceFile[];
  registryDependencies: DocsRegistryDependency[];
};

export type GuideSection = {
  id: string;
  title: string;
  body?: string;
  points?: string[];
  code?: GuideCodeId;
};

export type ComparedApplication = { name: string; url: string };

export type GuideFaq = { question: string; answer: string };

export type GuidePage = {
  id: GuideId;
  group: GuideGroupId;
  name: string;
  summary: string;
  layout?: "default" | "wide";
  hiddenFromNav?: boolean;
  sections: GuideSection[];
  comparedApplications?: readonly ComparedApplication[];
  faqs?: readonly GuideFaq[];
};

export type DocsSkill = {
  id: SkillId;
  title: string;
  concern: SkillConcernId;
  summary: string;
  goal: string;
  source?: {
    label: string;
    path: string;
  };
  checks: readonly string[];
  avoid: readonly string[];
};
export type DocsSkillConcern = SkillConcern;

export type DocsKitChoice = {
  id: string;
  label: string;
  description: string;
  example: SourceFile;
  usage: Record<IntegrationId, SourceFile>;
};

export type DocsKitVariant = DocsKitChoice;

export type DocsKitAlternative = DocsKitChoice & {
  registryKind: RegistryKindId;
  source: SourceFile;
  supportFiles: SourceFile[];
  registryDependencies: DocsRegistryDependency[];
  knobs: DocsKnobFamily[];
};

export type DocsKit = {
  composition: Composition;
  id: KitId;
  category: CatalogCategoryId;
  name: string;
  summary: string;
  status?: DocsStatus;
  previewClassName?: string;
  previewLayout?: PreviewLayout;
  previewDescription?: string;
  example: SourceFile;
  examples?: DocsComponentExample[];
  usage: Record<IntegrationId, SourceFile>;
  hook?: SourceFile;
  supportFiles?: SourceFile[];
  source: SourceFile;
  registryDependencies: DocsRegistryDependency[];
  registryKind: RegistryKindId;
  alternatives?: DocsKitAlternative[];
  variants?: DocsKitVariant[];
  knobs: DocsKnobFamily[];
};

export type DocsBlock = {
  id: BlockId;
  templateKind: TemplateKindId;
  name: string;
  summary: string;
  status?: DocsStatus;
  registryKind: RegistryKindId;
  example: SourceFile;
  usage: Record<IntegrationId, SourceFile>;
  registryDependencies: DocsRegistryDependency[];
  files: SourceFile[];
  composition: Composition;
};

export type DocsData = {
  guides: GuidePage[];
  skills: readonly DocsSkill[];
  skillConcerns: readonly DocsSkillConcern[];
  kits: DocsKit[];
  blocks: DocsBlock[];
  components: DocsComponent[];
  hooks: DocsHook[];
  utils: DocsUtil[];
  extensions: DocsExtension[];
  skinPages: DocsSkinPage[];
};

export type SetupPreferenceUpdate = Partial<{
  integration: IntegrationId;
}>;
