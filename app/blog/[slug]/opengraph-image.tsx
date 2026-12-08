import {
  OG_CONTENT_TYPE,
  OG_IMAGE_ID,
  OG_SIZE,
  ogCardResponse,
} from "@/lib/og-card";
import {
  getPublishedBlogArticleBySlug,
  getPublishedBlogArticles,
} from "@/lib/blog";

// Generated card for posts without an ogImage in frontmatter. Posts that
// have their own image get no generated card, so generateMetadata's
// openGraph image is used for them unchanged.

export function generateStaticParams() {
  return getPublishedBlogArticles().map((article) => ({
    slug: article.frontmatter.slug,
  }));
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const { slug } = await params;
  const article = getPublishedBlogArticleBySlug(slug);

  if (!article || article.frontmatter.ogImage) {
    return [];
  }

  return [
    {
      id: OG_IMAGE_ID,
      alt: article.frontmatter.title,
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
  const article = getPublishedBlogArticleBySlug(slug);

  if (!article) {
    return new Response("Not found", { status: 404 });
  }

  return ogCardResponse({
    title: article.frontmatter.title,
    category: article.frontmatter.category,
  });
}
