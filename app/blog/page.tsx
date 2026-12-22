import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { site } from "@/data/site";
import { getPublishedBlogArticles } from "@/lib/blog";
import { generatedOgImagePath } from "@/lib/og-card";
import { socialMetadata } from "@/lib/page-metadata";
import { hasPublishedTils } from "@/lib/til";

const description =
  "Technical articles on backend engineering, AI systems, reliability, and healthcare technology.";

export const metadata: Metadata = {
  title: "Technical Blog",
  description,
  alternates: {
    canonical: "/blog",
  },
  ...socialMetadata({
    title: `Technical Blog | ${site.name}`,
    description,
    path: "/blog",
  }),
};

type Article = ReturnType<typeof getPublishedBlogArticles>[number];

/**
 * The post's own image (featuredImage, then ogImage), or else the generated
 * Open Graph card from app/blog/[slug]/opengraph-image.tsx.
 */
function thumbnail(article: Article): string {
  const { featuredImage, ogImage, slug } = article.frontmatter;

  return featuredImage ?? ogImage ?? generatedOgImagePath(`/blog/${slug}`);
}

export default function BlogPage() {
  const articles = getPublishedBlogArticles();
  const showTilLink = hasPublishedTils();

  return (
    <Section spacing="spacious">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Writing
          </p>

          <h1 className="font-display text-4xl font-semibold tracking-tight leading-tight md:text-5xl">
            Notes on clinical workflows and backend systems.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
            Plain-English write-ups on hospital operations, backend engineering,
            and the practical decisions behind my healthcare AI projects.
          </p>

          {showTilLink ? (
            <nav
              aria-label="Writing sections"
              className="mt-7 inline-flex items-center gap-1 rounded-full border border-line bg-card p-1 shadow-[0_1px_2px_rgb(13_14_17/0.04)]"
            >
              <span
                aria-current="page"
                className="rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-canvas"
              >
                Articles
              </span>
              <Link
                href="/til"
                className="rounded-full px-4 py-1.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:bg-card-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                Today I Learned
              </Link>
            </nav>
          ) : null}
        </div>

        <div className="mt-16 grid gap-8">
          {articles.map((article) => {
            const image = thumbnail(article);

            return (
              <article
                key={article.frontmatter.slug}
                className="grid gap-6 border-t border-line pt-8 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8"
              >
                {image ? (
                  // Decorative: the title link next to it names the post.
                  <Image
                    src={image}
                    alt=""
                    width={1200}
                    height={630}
                    sizes="(min-width: 640px) 12rem, 100vw"
                    className="aspect-[1200/630] w-full rounded-card border border-line object-cover"
                  />
                ) : (
                  <div aria-hidden="true" />
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-ink-subtle">
                    <span>{article.frontmatter.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.frontmatter.date}>
                      {article.frontmatter.date}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{article.frontmatter.readingTime}</span>
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold md:text-3xl">
                    <Link
                      href={`/blog/${article.frontmatter.slug}`}
                      className="transition-colors hover:text-brand"
                    >
                      {article.frontmatter.title}
                    </Link>
                  </h2>

                  <p className="mt-4 max-w-3xl leading-7 text-ink-muted">
                    {article.frontmatter.summary}
                  </p>

                  <TextLink
                    href={`/blog/${article.frontmatter.slug}`}
                    className="mt-6"
                  >
                    Read article
                    <span className="sr-only">: {article.frontmatter.title}</span>
                  </TextLink>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
