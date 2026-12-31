import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MDXContent } from "@/components/mdx/MDXContent";
import { ReadingProgress } from "@/components/reading/ReadingProgress";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { site } from "@/data/site";
import {
  getPublishedBlogArticles,
  getPublishedBlogArticleBySlug,
} from "@/lib/blog";
import {
  blogArticleSchema,
  sectionBreadcrumbSchema,
  serializeJsonLd,
} from "@/lib/structured-data";

export const dynamicParams = false;

type BlogPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getPublishedBlogArticles().map((article) => ({
    slug: article.frontmatter.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedBlogArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const { frontmatter } = article;

  // Without its own ogImage, the image comes from ./opengraph-image.tsx.
  const ogImage = frontmatter.ogImage;

  return {
    title: frontmatter.title,
    description: frontmatter.summary,

    alternates: {
      canonical: `/blog/${frontmatter.slug}`,
    },

    openGraph: {
      title: frontmatter.title,
      description: frontmatter.summary,
      siteName: site.name,
      locale: "en_US",
      url: `/blog/${frontmatter.slug}`,
      type: "article",
      publishedTime: frontmatter.date,
      tags: frontmatter.tags,
      ...(ogImage && {
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: frontmatter.title,
          },
        ],
      }),
    },

    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description: frontmatter.summary,
      ...(ogImage && {
        images: [
          {
            url: ogImage,
            alt: frontmatter.title,
          },
        ],
      }),
    },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogPageProps) {
  const { slug } = await params;
  const article = getPublishedBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { frontmatter, content } = article;
  const techArticle = blogArticleSchema(frontmatter);
  const breadcrumb = sectionBreadcrumbSchema(
    "Blog",
    "/blog",
    frontmatter.title,
    frontmatter.slug,
  );

  return (
    <>
      <ReadingProgress />

      <Section spacing="spacious">
        <Container>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(techArticle),
            }}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(breadcrumb),
            }}
          />

          <header className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-block py-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle transition-colors hover:text-brand"
            >
              ← Back to Articles
            </Link>

            <div className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
              {frontmatter.category} · {frontmatter.readingTime}
            </div>

            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight leading-tight md:text-5xl">
              {frontmatter.title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-ink-muted">
              {frontmatter.summary}
            </p>

            <time
              dateTime={frontmatter.date}
              className="mt-6 block font-mono text-sm text-ink-subtle"
            >
              {frontmatter.date}
            </time>
          </header>

          <div className="mx-auto mt-14 max-w-3xl">
            <MDXContent source={content} />
          </div>

          <nav
            aria-label="Article navigation"
            className="mx-auto mt-16 flex max-w-3xl flex-wrap items-center justify-between gap-4 border-t border-line pt-8"
          >
            <TextLink href="/blog" showArrow={false}>
              ← All articles
            </TextLink>
            <TextLink href="/til">Browse Today I Learned</TextLink>
          </nav>
        </Container>
      </Section>
    </>
  );
}