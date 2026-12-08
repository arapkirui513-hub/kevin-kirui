import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MDXContent } from "@/components/mdx/MDXContent";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import {
  getPublishedBlogArticles,
  getPublishedBlogArticleBySlug,
} from "@/lib/blog";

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
      url: `/blog/${frontmatter.slug}`,
      type: "article",
      publishedTime: frontmatter.date,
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
      ...(ogImage && { images: [ogImage] }),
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

  return (
    <Section spacing="spacious">
      <Container>
        <header className="mx-auto max-w-3xl">
          <div className="font-mono text-xs uppercase tracking-[0.14em] opacity-60">
            {frontmatter.category} · {frontmatter.readingTime}
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight leading-tight md:text-5xl">
            {frontmatter.title}
          </h1>

          <p className="mt-6 text-lg leading-8 opacity-75">
            {frontmatter.summary}
          </p>

          <time
            dateTime={frontmatter.date}
            className="mt-6 block font-mono text-sm opacity-60"
          >
            {frontmatter.date}
          </time>
        </header>

        <article className="mx-auto mt-14 max-w-3xl">
          <MDXContent source={content} />
        </article>
      </Container>
    </Section>
  );
}