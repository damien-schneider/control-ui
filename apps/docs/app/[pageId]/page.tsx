import { notFound } from "next/navigation";
import { PagePreviewsProvider } from "@/app/(features)/components/previews";
import { themeEditorPreviews } from "@/app/(features)/components/server-previews";
import { getDocsData } from "@/app/(features)/model/data";
import { guidePageIds, isGuidePageId } from "@/app/(features)/model/page-ids";
import { GuideContent, isContentGuideId } from "@/app/(features)/page-templates/guide-content";
import { GuidePage } from "@/app/(features)/page-templates/guide-page";
import { DocsPageStructuredData, metadataForDocsPath } from "@/app/(features)/seo/seo";

type PageProps = { params: Promise<{ pageId: string }> };

export function generateStaticParams() {
  return guidePageIds.map((pageId) => ({ pageId }));
}

export async function generateMetadata({ params }: PageProps) {
  const { pageId } = await params;
  return metadataForDocsPath(`/${pageId}`);
}

export default async function DocsPage({ params }: PageProps) {
  const { pageId } = await params;

  if (!isGuidePageId(pageId)) notFound();
  const page = getDocsData().guides.find((guide) => guide.id === pageId);
  if (!page) notFound();
  const previews = page.id === "theme-editor" ? themeEditorPreviews() : { initial: {} };

  return (
    <PagePreviewsProvider previews={previews}>
      <DocsPageStructuredData pathname={`/${pageId}`} />
      <GuidePage page={page}>{isContentGuideId(page.id) ? <GuideContent guideId={page.id} /> : null}</GuidePage>
    </PagePreviewsProvider>
  );
}
