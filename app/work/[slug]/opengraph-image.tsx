import {
  OG_CONTENT_TYPE,
  OG_IMAGE_ID,
  OG_SIZE,
  ogCardResponse,
} from "@/lib/og-card";
import {
  getPublishedCaseStudies,
  getPublishedCaseStudyBySlug,
} from "@/lib/case-studies";

// Generated card for case studies without an ogImage in frontmatter.
// Case studies that have their own image get no generated card, so
// generateMetadata's openGraph image is used for them unchanged.

export function generateStaticParams() {
  return getPublishedCaseStudies().map((caseStudy) => ({
    slug: caseStudy.frontmatter.slug,
  }));
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const { slug } = await params;
  const caseStudy = getPublishedCaseStudyBySlug(slug);

  if (!caseStudy || caseStudy.frontmatter.ogImage) {
    return [];
  }

  return [
    {
      id: OG_IMAGE_ID,
      alt: caseStudy.frontmatter.title,
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
    },
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudy = getPublishedCaseStudyBySlug(slug);

  if (!caseStudy) {
    return new Response("Not found", { status: 404 });
  }

  return ogCardResponse({
    title: caseStudy.frontmatter.title,
    category: caseStudy.frontmatter.category,
  });
}
