import { categoriesWithEntries } from "@/app/(features)/catalog/categories";
import { componentEntries } from "@/app/(features)/catalog/components";
import { kitEntries } from "@/app/(features)/catalog/kits";
import type { CatalogOverviewId } from "@/app/(features)/catalog/overviews";
import { skinsOverviewId } from "@/app/(features)/catalog/skins";
import { templateKinds } from "@/app/(features)/catalog/template-kinds";
import { installedDependencyFiles, supportFilesFor } from "@/app/(features)/model/registry";
import type {
  ActivePageId,
  DocsBlock,
  DocsComponent,
  DocsData,
  DocsExtension,
  DocsHook,
  DocsKit,
  DocsSkill,
  DocsSkinPage,
  DocsUtil,
  GuidePage as GuidePageData,
} from "@/app/(features)/model/types";
import { hasExtensionDemo } from "@/app/(features)/page-templates/extension-demo-ids";
import type { PageWidth } from "@/components/control-ui/ui/page-layout";

type PageLink = { href: string; label: string };

export type PageOutline = { width: PageWidth; links: PageLink[] };

function componentPageLinks(activeComponent: DocsComponent, extensions: DocsExtension[]) {
  const { supportFiles = [], registryDependencies } = activeComponent.registry;
  const hasDependencies = installedDependencyFiles(supportFiles).length > 0 || registryDependencies.length > 0;

  return [
    { href: "#preview", label: "Preview" },
    ...((activeComponent.registry.examples?.length ?? 0) > 0 ? [{ href: "#examples", label: "Examples" }] : []),
    { href: "#composition", label: "Composition" },
    { href: "#install", label: "Installation" },
    ...(hasDependencies ? [{ href: "#dependencies", label: "Dependencies" }] : []),
    { href: "#source", label: "Source" },
    ...(extensions.some((extension) => extension.appliesTo?.some((id) => id === activeComponent.id))
      ? [{ href: "#extensions", label: "Extensions" }]
      : []),
    ...(activeComponent.registry.knobs.length > 0 ? [{ href: "#knobs", label: "Knobs" }] : []),
  ];
}

function kitPageLinks(kit: DocsKit, extensions: DocsExtension[]) {
  const hasDependencies = installedDependencyFiles(supportFilesFor(kit)).length > 0 || kit.registryDependencies.length > 0;
  const hasExtensions = extensions.some((extension) => extension.appliesTo?.some((id) => id === kit.id));

  return [
    ...(kit.alternatives ? [{ href: "#alternatives", label: "Alternatives" }] : []),
    ...(kit.variants ? [{ href: "#variants", label: "Variants" }] : []),
    { href: "#preview", label: "Preview" },
    ...((kit.examples?.length ?? 0) > 0 ? [{ href: "#examples", label: "Examples" }] : []),
    { href: "#composition", label: "Composition" },
    { href: "#install", label: "Installation" },
    { href: "#usage", label: "Usage" },
    ...(hasDependencies ? [{ href: "#dependencies", label: "Dependencies" }] : []),
    { href: "#source", label: "Source" },
    ...(hasExtensions ? [{ href: "#extensions", label: "Extensions" }] : []),
    ...(kit.knobs.length > 0 ? [{ href: "#knobs", label: "Knobs" }] : []),
  ];
}

function skinsOverviewPageLinks(): PageLink[] {
  return [
    { href: "#skin-values", label: "Where skin values live" },
    { href: "#tokens", label: "Token contract" },
    { href: "#anatomy", label: "Anatomy contract" },
    { href: "#requirements", label: "Requirements" },
    { href: "#adornments", label: "Adornments" },
    { href: "#motion", label: "Motion flag" },
    { href: "#component-knobs", label: "Component knobs" },
    { href: "#packs", label: "Skins" },
  ];
}

function catalogOverviewPageLinks(overview: CatalogOverviewId): PageLink[] {
  if (overview === "kits") return categoriesWithEntries(kitEntries).map((category) => ({ href: `#${category.id}`, label: category.label }));
  if (overview === "templates") return templateKinds.map((kind) => ({ href: `#${kind.slug}`, label: kind.label }));
  return categoriesWithEntries(componentEntries).map((category) => ({ href: `#${category.id}`, label: category.label }));
}

function guidePageLinks(guide: GuidePageData): PageLink[] {
  return [
    ...guide.sections.map((section) => ({ href: `#${section.id}`, label: section.title })),
    ...(guide.faqs && guide.faqs.length > 0 ? [{ href: "#faq", label: "Frequently asked questions" }] : []),
  ];
}

function skinPageLinks(skin: DocsSkinPage): PageLink[] {
  return [
    ...(skin.files.length > 0 ? [{ href: "#source", label: "Source" }] : []),
    { href: "#install", label: skin.docsOnly || skin.files.length === 0 ? "Availability" : "Installation" },
  ];
}

function skillPageLinks(skill: DocsSkill): PageLink[] {
  return [
    { href: "#checks", label: "Checks" },
    { href: "#avoid", label: "Avoid" },
    ...(skill.source ? [{ href: "#source", label: "Source" }] : []),
  ];
}

function extensionPageLinks(extension: DocsExtension): PageLink[] {
  return [
    ...(hasExtensionDemo(extension.id) ? [{ href: "#preview", label: "Preview" }] : []),
    { href: "#attach", label: "Attachment" },
    { href: "#install", label: "Installation" },
    { href: "#activation", label: "Activation" },
    ...(extension.registryDependencies.length > 0 ? [{ href: "#library-dependencies", label: "Library dependencies" }] : []),
    { href: "#source", label: "Source" },
  ];
}

function referencePageLinks(reference: DocsHook | DocsUtil): PageLink[] {
  return [
    ...("hasPreview" in reference && reference.hasPreview ? [{ href: "#preview", label: "Preview" }] : []),
    { href: "#install", label: "Installation" },
    { href: "#source", label: "Source" },
  ];
}

function templatePageLinks(template: DocsBlock): PageLink[] {
  return [
    { href: "#preview", label: "Preview" },
    { href: "#composition", label: "Composition" },
    { href: "#install", label: "Installation" },
    { href: "#usage", label: "Usage" },
    ...(template.registryDependencies.length > 0 ? [{ href: "#library-dependencies", label: "Library dependencies" }] : []),
    { href: "#included-source", label: "Included source" },
  ];
}

export function pageLinks({
  activeGuide,
  activeSkill,
  activeTemplate,
  activeComponent,
  activeReference,
  activeExtension,
  activeSkinPage,
  activeSkinsOverview,
  activeCatalogOverview,
  kit,
  extensions,
}: {
  activeGuide?: GuidePageData;
  activeSkill?: DocsSkill;
  activeTemplate?: DocsBlock;
  activeComponent?: DocsComponent;
  activeReference?: DocsHook | DocsUtil;
  activeExtension?: DocsExtension;
  activeSkinPage?: DocsSkinPage;
  activeSkinsOverview?: boolean;
  activeCatalogOverview?: CatalogOverviewId;
  kit?: DocsKit;
  components: DocsComponent[];
  extensions: DocsExtension[];
}) {
  if (activeGuide) return guidePageLinks(activeGuide);

  if (activeCatalogOverview) return catalogOverviewPageLinks(activeCatalogOverview);
  if (activeSkinsOverview) return skinsOverviewPageLinks();
  if (activeSkinPage) return skinPageLinks(activeSkinPage);
  if (activeSkill) return skillPageLinks(activeSkill);
  if (activeExtension) return extensionPageLinks(activeExtension);
  if (activeReference) return referencePageLinks(activeReference);
  if (activeTemplate) return templatePageLinks(activeTemplate);

  if (activeComponent) return componentPageLinks(activeComponent, extensions);

  return kit ? kitPageLinks(kit, extensions) : [];
}

function guidePageWidth(guideLayout: GuidePageData["layout"], catalogOverview: CatalogOverviewId | undefined): PageWidth {
  if (guideLayout === "wide" || catalogOverview) return "wide";
  return "prose";
}

export function pageOutline(activePage: ActivePageId, catalog: DocsData): PageOutline {
  const { guides, skills, kits, blocks, components, hooks, utils, extensions, skinPages } = catalog;
  const activeGuide = guides.find((item) => item.id === activePage);
  const activeSkill = skills.find((item) => item.id === activePage);
  const activeTemplate = blocks.find((item) => item.id === activePage);
  const activeComponent = components.find((item) => item.id === activePage);
  const activeReference = hooks.find((item) => item.id === activePage) ?? utils.find((item) => item.id === activePage);
  const activeExtension = extensions.find((item) => item.id === activePage);
  const activeCatalogOverview = activePage === "kits" || activePage === "components" || activePage === "templates" ? activePage : undefined;
  const activeSkinsOverview = activePage === skinsOverviewId;
  const activeSkinPage = skinPages.find((item) => item.id === activePage);
  const matchedElsewhere =
    activeGuide ?? activeSkill ?? activeTemplate ?? activeComponent ?? activeReference ?? activeExtension ?? activeCatalogOverview;
  const kit = matchedElsewhere || activeSkinsOverview || activeSkinPage ? undefined : kits.find((item) => item.id === activePage);

  return {
    width: activeSkinPage ? "wide" : guidePageWidth(activeGuide?.layout, activeCatalogOverview),
    links: pageLinks({
      activeGuide,
      activeSkill,
      activeTemplate,
      activeComponent,
      activeReference,
      activeExtension,
      activeSkinPage,
      activeSkinsOverview,
      activeCatalogOverview,
      kit,
      components,
      extensions,
    }),
  };
}
