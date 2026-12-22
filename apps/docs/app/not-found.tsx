import { FileNotFoundIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Metadata } from "next";
import { IntentLink } from "@/app/(features)/client/intent-link";
import { ButtonLink } from "@/components/control-ui/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia } from "@/components/control-ui/ui/empty";
import { Heading } from "@/components/control-ui/ui/typography";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Empty className="min-h-svh">
      <EmptyHeader>
        <EmptyMedia>
          <HugeiconsIcon aria-hidden icon={FileNotFoundIcon} strokeWidth={1.7} />
        </EmptyMedia>
        <Heading level={1} size="heading-3">
          We couldn’t find that page
        </Heading>
        <EmptyDescription className="text-pretty">
          The URL may be outdated, or the page moved while the library was reorganised.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row flex-wrap justify-center">
        <ButtonLink render={<IntentLink href="/get-started" />} variant="solid" tone="primary">
          Start with the guides
        </ButtonLink>
        <ButtonLink render={<IntentLink href="/components" />} variant="surface">
          Browse components
        </ButtonLink>
      </EmptyContent>
    </Empty>
  );
}
