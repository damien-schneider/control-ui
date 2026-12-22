import "server-only";

import type { MDXComponents } from "mdx/types";
import type { ComponentType } from "react";
import { AgentSetup } from "@/app/(features)/create/agent-setup";
import { CreateCommand } from "@/app/(features)/create/create-command";
import { ColorFoundations } from "@/app/(features)/foundations/color-foundations";
import { ElevationFoundations } from "@/app/(features)/foundations/elevation-foundations";
import { FocusFoundations } from "@/app/(features)/foundations/focus-foundations";
import { MotionFoundations } from "@/app/(features)/foundations/motion-foundations";
import { RadiusFoundations } from "@/app/(features)/foundations/radius-foundations";
import { SizingFoundations } from "@/app/(features)/foundations/sizing-foundations";
import { SurfaceFoundations } from "@/app/(features)/foundations/surface-foundations";
import { TypographyFoundations } from "@/app/(features)/foundations/typography-foundations";
import type { GuideId } from "@/app/(features)/model/types";
import { MarkdownRoot } from "@/components/control-ui/ui/markdown-elements";
import AgentSkillContent from "@/content/guides/agent-skill.mdx";
import AgentSurfaceContent from "@/content/guides/agent-surface.mdx";
import ArchitectureContent from "@/content/guides/architecture.mdx";
import BestReactComponentLibrariesContent from "@/content/guides/best-react-component-libraries-for-ai-interfaces.mdx";
import BuildAScreenContent from "@/content/guides/build-a-screen.mdx";
import ComponentsMissingFromShadcnUiContent from "@/content/guides/components-missing-from-shadcn-ui.mdx";
import ControlUiVsShadcnUiContent from "@/content/guides/control-ui-vs-shadcn-ui.mdx";
import CreateContent from "@/content/guides/create.mdx";
import CreateASkinContent from "@/content/guides/create-a-skin.mdx";
import FoundationsContent from "@/content/guides/foundations.mdx";
import GetStartedContent from "@/content/guides/get-started.mdx";
import LockInContent from "@/content/guides/lock-in.mdx";
import OverviewContent from "@/content/guides/overview.mdx";
import SetupPromptContent from "@/content/guides/setup-prompt.mdx";
import ShadcnCompatibilityContent from "@/content/guides/shadcn-compatibility.mdx";
import ThemingContent from "@/content/guides/theming.mdx";
import UpdateContent from "@/content/guides/update.mdx";
import { ArchitectureLayers, CustomizationLadder, RegistryPipeline, SkinFileStack, SkinResolutionMap } from "./architecture-visuals";
import { GuideCheck, GuideCode, GuidePoint, GuidePoints, GuideSection, InstallPaths } from "./guide-code";
import { AgentSurfaceMap, CompatibilityBridge, CssFirstDecisionMap } from "./guide-maps";

type GuideDocument = ComponentType<{ components?: MDXComponents }>;

type ContentGuideId = Exclude<GuideId, "theme-editor" | "theme-accessibility">;

const guideContent: Record<ContentGuideId, GuideDocument> = {
  create: CreateContent,
  overview: OverviewContent,
  "get-started": GetStartedContent,
  "build-a-screen": BuildAScreenContent,
  theming: ThemingContent,
  update: UpdateContent,
  "setup-prompt": SetupPromptContent,
  "agent-skill": AgentSkillContent,
  "create-a-skin": CreateASkinContent,
  foundations: FoundationsContent,
  "shadcn-compatibility": ShadcnCompatibilityContent,
  architecture: ArchitectureContent,
  "lock-in": LockInContent,
  "agent-surface": AgentSurfaceContent,
  "control-ui-vs-shadcn-ui": ControlUiVsShadcnUiContent,
  "best-react-component-libraries-for-ai-interfaces": BestReactComponentLibrariesContent,
  "components-missing-from-shadcn-ui": ComponentsMissingFromShadcnUiContent,
};

const guideComponents = {
  AgentSetup,
  CreateCommand,
  InstallPaths,
  GuideCheck,
  GuideCode,
  GuidePoint,
  GuidePoints,
  GuideSection,
  ArchitectureLayers,
  SkinFileStack,
  CustomizationLadder,
  SkinResolutionMap,
  RegistryPipeline,
  CssFirstDecisionMap,
  CompatibilityBridge,
  AgentSurfaceMap,
  ColorFoundations,
  TypographyFoundations,
  SurfaceFoundations,
  ElevationFoundations,
  RadiusFoundations,
  SizingFoundations,
  MotionFoundations,
  FocusFoundations,
} satisfies MDXComponents;

export function isContentGuideId(id: GuideId): id is ContentGuideId {
  return id in guideContent;
}

/** Rendered on the server, so a visitor downloads the guide they opened instead of the code of every guide. */
export function GuideContent({ guideId }: { guideId: ContentGuideId }) {
  const Content = guideContent[guideId];
  return (
    <MarkdownRoot className="grid min-w-0 gap-12">
      <Content components={guideComponents} />
    </MarkdownRoot>
  );
}
