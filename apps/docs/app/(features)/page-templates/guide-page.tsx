"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import type { GuidePage as GuidePageData } from "@/app/(features)/model/types";
import { Card, CardContent } from "@/components/control-ui/ui/card";
import { Heading, Text } from "@/components/control-ui/ui/typography";
import { SKIN_CATEGORY, type ThemeCategoryId } from "@/components/theme-drawer/theme-categories";
import { AgentActions } from "./agent-actions";
import { PageHeader } from "./shared";

const ThemeEditor = dynamic(() => import("@/components/theme-drawer/theme-editor").then((module) => module.ThemeEditor));
const ThemeAccessibility = dynamic(() =>
  import("@/app/(features)/theme-accessibility/theme-accessibility").then((module) => module.ThemeAccessibility),
);

type GuidePageProps = {
  page: GuidePageData;
  themeCategory?: ThemeCategoryId;
  /** The guide's text; the theme tools bring their own content. */
  children?: ReactNode;
};

function GuideBody({ page, themeCategory = SKIN_CATEGORY, children }: GuidePageProps) {
  if (page.id === "theme-editor") return <ThemeEditor category={themeCategory} />;
  if (page.id === "theme-accessibility") return <ThemeAccessibility />;
  return children;
}

export function GuidePage({ page, themeCategory, children }: GuidePageProps) {
  const isThemeEditor = page.id === "theme-editor";
  return (
    <section className="docs-article">
      <PageHeader
        label="Guide"
        title={page.name}
        summary={page.summary}
        focusOnMount={isThemeEditor}
        actions={isThemeEditor ? undefined : <AgentActions name={page.name} />}
      />

      <div className="grid min-w-0 grid-cols-1 gap-12">
        <GuideBody page={page} themeCategory={themeCategory}>
          {children}
        </GuideBody>
        {page.faqs && page.faqs.length > 0 ? (
          <section id="faq" className="min-w-0 scroll-mt-20">
            <Heading level={2}>Frequently asked questions</Heading>
            <div className="mt-4 grid gap-3">
              {page.faqs.map((faq) => (
                <Card key={faq.question} size="sm">
                  <CardContent className="grid gap-1.5">
                    <Heading level={3} size="label" weight="medium">
                      {faq.question}
                    </Heading>
                    <Text as="p" tone="muted">
                      {faq.answer}
                    </Text>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </section>
  );
}
