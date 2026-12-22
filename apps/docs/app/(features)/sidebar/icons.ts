import {
  AiGenerativeIcon,
  BlocksIcon,
  BlurIcon,
  Book04Icon,
  BubbleChatIcon,
  CodeSquareIcon,
  ContractsIcon,
  CustomizeIcon,
  FormIcon,
  FunctionSquareIcon,
  HierarchyIcon,
  Layers01Icon,
  Layout01Icon,
  MagicWand01Icon,
  MouseLeftClick01Icon,
  Navigation01Icon,
  Notification01Icon,
  PaintBrush01Icon,
  PlusSignSquareIcon,
  TextFontIcon,
  ViewIcon,
  WebDesign01Icon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { referenceGroupTitle, referenceOverview } from "@/app/(features)/catalog/guides";
import { catalogOverview } from "@/app/(features)/catalog/overviews";
import type { TemplateKindId } from "@/app/(features)/catalog/template-kinds";
import type { DocsSkillConcern } from "@/app/(features)/model/types";
import { THEME_EDITOR_PATH } from "@/components/theme-drawer/theme-categories";
import type { CatalogNavGroupId, DocsNavCatalog, SidebarDoor } from "./types";

export const skillConcernSidebarIcons = {
  "css-first": WebDesign01Icon,
  "react-code-quality": CodeSquareIcon,
  architecture: HierarchyIcon,
  "ui-tailwind": PaintBrush01Icon,
  ux: MagicWand01Icon,
  "control-ui": AiGenerativeIcon,
} as const satisfies Record<DocsSkillConcern["id"], IconSvgElement>;

export const catalogNavGroupIcons = {
  chat: BubbleChatIcon,
  actions: MouseLeftClick01Icon,
  forms: FormIcon,
  overlays: Layers01Icon,
  navigation: Navigation01Icon,
  feedback: Notification01Icon,
  layout: Layout01Icon,
  display: ViewIcon,
  content: TextFontIcon,
  effects: BlurIcon,
  hooks: FunctionSquareIcon,
  utils: ContractsIcon,
  extensions: PlusSignSquareIcon,
} as const satisfies Record<CatalogNavGroupId, IconSvgElement>;

const templatesOverview = catalogOverview("templates");

export function sidebarDoors(skills: DocsNavCatalog["skills"]): SidebarDoor[] {
  return [
    { id: "templates", title: templatesOverview.name, icon: BlocksIcon, href: templatesOverview.href, overviewId: templatesOverview.id },
    { id: "practices", title: "Practices", icon: Book04Icon, href: `/skills/${skills[0]?.id ?? ""}` },
    {
      id: "reference",
      title: referenceGroupTitle,
      icon: HierarchyIcon,
      href: `/${referenceOverview.id}`,
      overviewId: referenceOverview.id,
    },
  ];
}

export const themeEditorDoor = {
  id: "theme-editor",
  title: "Theme editor",
  icon: CustomizeIcon,
  href: THEME_EDITOR_PATH,
} as const satisfies SidebarDoor;

export const templateKindSidebarIcons = {
  screen: Layout01Icon,
  pattern: BlocksIcon,
} as const satisfies Record<TemplateKindId, IconSvgElement>;
