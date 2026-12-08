import Link from "next/link";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getPublishedBlogArticles } from "@/lib/blog";
import { hasPublishedTils } from "@/lib/til";

export const metadata = {
  title: "Technical Blog",
  description:
    "Technical articles on backend engineering, AI systems, reliability, and healthcare technology.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const articles = getPublishedBlogArticles();
  const showTilLink = hasPublishedTils();

  return (
    <Section spacing="spacious">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Technical Blog
          </p>

          <h1 className="font-display text-4xl font-semibold tracking-tight leading-tight md:text-5xl">
            Engineering notes from building AI systems.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 opacity-75">
            Practical write-ups on backend engineering, AI systems,
            reliability, and the engineering decisions behind my projects.
          </p>

          {showTilLink ? (
            <p className="mt-6 font-mono text-sm opacity-75">
              Short notes:{" "}
              <Link
                href="/til"
                className="underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                Today I Learned →
              </Link>
            </p>
          ) : null}
        </div>

        <div className="mt-16 grid gap-8">
          {articles.map((article) => (
            <article
              key={article.frontmatter.slug}
              className="border-t border-current/10 pt-8"
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] opacity-60">
                <span>{article.frontmatter.category}</span>
                <span>·</span>
                <time dateTime={article.frontmatter.date}>
                  {article.frontmatter.date}
                </time>
                <span>·</span>
                <span>{article.frontmatter.readingTime}</span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold md:text-3xl">
                <Link
                  href={`/blog/${article.frontmatter.slug}`}
                  className="transition-opacity hover:opacity-70"
                >
                  {article.frontmatter.title}
                </Link>
              </h2>

              <p className="mt-4 max-w-3xl leading-7 opacity-75">
                {article.frontmatter.summary}
              </p>

              <Link
                href={`/blog/${article.frontmatter.slug}`}
                className="mt-6 inline-flex font-mono text-sm underline underline-offset-4"
              >
                Read technical write-up →
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}