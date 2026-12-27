import { LegalPage } from "@/app/(features)/page-templates/legal-page";
import { DocsPageStructuredData, metadataForDocsPath } from "@/app/(features)/seo/seo";

export const metadata = metadataForDocsPath("/legal");

export default function LegalRoute() {
  return (
    <>
      <DocsPageStructuredData pathname="/legal" />
      <LegalPage />
    </>
  );
}
