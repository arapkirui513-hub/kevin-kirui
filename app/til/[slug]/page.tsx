import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MDXContent } from "@/components/mdx/MDXContent";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { site } from "@/data/site";
import {
  sectionBreadcrumbSchema,
  serializeJsonLd,
  tilNoteSchema,
} from "@/lib/structured-data";
import { getVisibleTilBySlug, getVisibleTils } from "@/lib/til";

export const dynamicParams = false;

type TilPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getVisibleTils().map((til) => ({
    slug: til.slug,
  }));
}

export async function generateMetadata({
  params,
}: TilPageProps): Promise<Metadata> {
  const { slug } = await params;
  const til = getVisibleTilBySlug(slug);

  if (!til) {
    return {
      title: "Note Not Found",
    };
  }

  const { frontmatter } = til;
  const url = `/til/${slug}`;

  return {
    title: frontmatter.title,
    description: frontmatter.summary,
    keywords: frontmatter.tags,

    alternates: {
      canonical: url,
    },

    // Drafts only render outside production; keep them out of any index.
    ...(frontmatter.draft ? { robots: { index: false, follow: false } } : {}),

    openGraph: {
      title: frontmatter.title,
      description: frontmatter.summary,
      siteName: site.name,
      locale: "en_US",
      url,
      type: "article",
      publishedTime: frontmatter.date,
      tags: frontmatter.tags,
      images: [
        {
          url: site.seo.defaultImage,
          width: 1200,
          height: 630,
          alt: frontmatter.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description: frontmatter.summary,
      images: [
        {
          url: site.seo.defaultImage,
          alt: frontmatter.title,
        },
      ],
    },
  };
}

export default async function TilPage({ params }: TilPageProps) {
  const { slug } = await params;
  const til = getVisibleTilBySlug(slug);

  if (!til) {
    notFound();
  }

  const { frontmatter, content } = til;
  const techArticle = tilNoteSchema(slug, frontmatter);
  const breadcrumb = sectionBreadcrumbSchema(
    "Today I Learned",
    "/til",
    frontmatter.title,
    slug,
  );

  return (
    <Section spacing="regular">
      <Container>
        {!frontmatter.draft ? (
          <>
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
          </>
        ) : null}

        <header className="mx-auto max-w-3xl">
          <Link
            href="/til"
            className="inline-block py-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle transition-colors hover:text-brand"
          >
            ← Today I Learned
          </Link>

          <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight leading-tight md:text-4xl">
            {frontmatter.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-ink-subtle">
            <time dateTime={frontmatter.date}>{frontmatter.date}</time>
            {frontmatter.draft ? (
              <span className="rounded-full border border-tint-border bg-tint px-2 py-0.5 uppercase tracking-[0.12em] text-brand">
                Draft
              </span>
            ) : null}
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {frontmatter.tags.map((tag) => (
                <li key={tag}>#{tag}</li>
              ))}
            </ul>
          </div>
        </header>

        <div className="mx-auto mt-10 max-w-3xl">
          <MDXContent source={content} className="case-study-content til-content" />
        </div>

        <nav
          aria-label="Note navigation"
          className="mx-auto mt-16 flex max-w-3xl flex-wrap items-center justify-between gap-4 border-t border-line pt-8"
        >
          <TextLink href="/til" showArrow={false}>
            ← All Today I Learned notes
          </TextLink>
          <TextLink href="/blog">Read longer articles</TextLink>
        </nav>
      </Container>
    </Section>
  );
}
