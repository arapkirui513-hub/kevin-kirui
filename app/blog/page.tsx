import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { site } from "@/data/site";
import { getPublishedBlogArticles } from "@/lib/blog";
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

export default function BlogPage() {
  const articles = getPublishedBlogArticles();
  const showTilLink = hasPublishedTils();

  return (
    <Section spacing="spacious">
      <Container>
        <div className="max-w-3xl">
          <SectionHeading
            as="h1"
            eyebrow="Writing"
            title="Notes on clinical workflows and backend systems."
            description="Plain-English write-ups on hospital operations, backend engineering, and the practical decisions behind my healthcare AI projects."
          />

          {showTilLink ? (
            <nav
              aria-label="Writing sections"
              className="mt-7 inline-flex items-center gap-1 rounded-full border border-line bg-card p-1 shadow-[0_1px_2px_rgb(13_14_17/0.04)]"
            >
              <span
                aria-current="page"
                className="rounded-full bg-brand px-4 py-1.5 text-sm font-medium text-on-brand"
              >
                Articles
              </span>
              <Link
                href="/til"
                className="rounded-full px-4 py-1.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:bg-tint hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                Today I Learned
              </Link>
            </nav>
          ) : null}
        </div>

        <div className="mt-16 grid max-w-4xl gap-8">
          {articles.map((article) => {
            const image = article.frontmatter.featuredImage;
            const href = `/blog/${article.frontmatter.slug}`;

            return (
              <article
                key={article.frontmatter.slug}
                className={
                  image
                    ? "grid gap-6 border-t border-line pt-8 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
                    : "border-t border-line pt-8"
                }
              >
                {image ? (
                  <Link
                    href={href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group block overflow-hidden rounded-card border border-line bg-card-strong"
                  >
                    <Image
                      src={image}
                      alt=""
                      width={1200}
                      height={630}
                      sizes="(min-width: 640px) 14rem, 100vw"
                      className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                ) : null}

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

                  <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                    <Link
                      href={href}
                      className="transition-colors hover:text-brand"
                    >
                      {article.frontmatter.title}
                    </Link>
                  </h2>

                  <p className="mt-3 max-w-3xl leading-7 text-ink-muted">
                    {article.frontmatter.summary}
                  </p>

                  <TextLink href={href} className="mt-5">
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
