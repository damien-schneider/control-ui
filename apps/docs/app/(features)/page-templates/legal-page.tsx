"use client";

import { legalPage } from "@/app/(features)/catalog/guides";
import { MarkdownRoot } from "@/components/control-ui/ui/markdown-elements";
import LegalContent from "@/content/legal.mdx";
import { GuideSection } from "./guide-code";
import { PageHeader } from "./shared";

export function LegalPage() {
  return (
    <section className="docs-article">
      <PageHeader label="Docs" title={legalPage.name} summary={legalPage.summary} />
      <MarkdownRoot className="grid min-w-0 gap-12">
        <LegalContent components={{ GuideSection }} />
      </MarkdownRoot>
    </section>
  );
}
