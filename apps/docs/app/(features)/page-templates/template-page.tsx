"use client";

import { getTemplateKind } from "@/app/(features)/catalog/template-kinds";
import { BlockPreview } from "@/app/(features)/components/previews";
import { PreviewTabs, SourceTabs } from "@/app/(features)/components/source";
import { publicRegistryHref, registryInstallCommands } from "@/app/(features)/model/registry";
import type { DocsBlock, SourceFile } from "@/app/(features)/model/types";
import { Card, CardContent } from "@/components/control-ui/ui/card";
import { Text } from "@/components/control-ui/ui/typography";
import { AgentActions } from "./agent-actions";
import { blockPreviewCode } from "./block-preview-code";
import { IntegrationSelect, integrationChangesCode, useDocsIntegration } from "./integration";
import {
  CompositionSection,
  InstallPanel,
  PageHeader,
  RegistryDependencyReferences,
  SectionCode,
  SectionStack,
  SectionTitle,
} from "./shared";

export function TemplatePage({ block }: { block: DocsBlock }) {
  const integration = useDocsIntegration();
  const kind = getTemplateKind(block.templateKind);
  const commands = registryInstallCommands(block.registryKind);
  const manifestHref = publicRegistryHref(block.registryKind);
  const files = block.files;
  const previewCode = blockPreviewCode(block);
  const usageCode = block.usage[integration].code;
  const usageChangesWithIntegration = integrationChangesCode((id) => block.usage[id].code);

  return (
    <section className="docs-article">
      <PageHeader
        label={kind.singularLabel}
        title={block.name}
        summary={block.summary}
        status={block.status}
        actions={<AgentActions name={block.name} installCommand={commands[0]?.value} />}
      />
      <PreviewTabs code={previewCode} previewClassName="block min-h-0 p-0" previewFramed={false}>
        <BlockPreview blockId={block.id} integration={integration} />
      </PreviewTabs>

      <SectionStack>
        <CompositionSection items={block.composition} />
        <InstallPanel commands={commands} manifestHref={manifestHref} />
        <SectionCode id="usage" title="Usage" code={usageCode} controls={usageChangesWithIntegration ? <IntegrationSelect /> : undefined} />
        <RegistryDependencyReferences dependencies={block.registryDependencies} />
        <section id="included-source" className="min-w-0 scroll-mt-20">
          <SectionTitle
            title="Owned source"
            description="This template’s recipe and private support files. Public dependencies stay linked above."
          />
          <div className="grid gap-2">
            {files.map((file) => (
              <BlockFile key={file.path} file={file} />
            ))}
          </div>
          <div className="mt-4 min-w-0">
            <SourceTabs files={files} />
          </div>
        </section>
      </SectionStack>
    </section>
  );
}

function BlockFile({ file }: { file: SourceFile }) {
  return (
    <Card size="sm" className="min-w-0">
      <CardContent className="flex items-center justify-between gap-4">
        <Text weight="medium">{file.label}</Text>
        <Text as="code" size="label" tone="muted" className="min-w-0 truncate">
          {file.path}
        </Text>
      </CardContent>
    </Card>
  );
}
