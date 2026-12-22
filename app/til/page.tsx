import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { site } from "@/data/site";
import { socialMetadata } from "@/lib/page-metadata";
import { getVisibleTils } from "@/lib/til";

const title = "Today I Learned";
const description =
  "Short notes on things I learned while building: small fixes, tooling surprises and quick lessons.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/til",
  },
  ...socialMetadata({
    title: `${title} | ${site.name}`,
    description,
    path: "/til",
  }),
};

export default function TilIndexPage() {
  const tils = getVisibleTils();

  return (
    <Section spacing="spacious">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Today I Learned
          </p>

          <h1 className="font-display text-4xl font-semibold tracking-tight leading-tight md:text-5xl">
            Short notes.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
            One-minute lessons from hospital workflows, data pipelines, and
            backend engineering, written in plain language.
          </p>

          <nav
            aria-label="Writing sections"
            className="mt-7 inline-flex items-center gap-1 rounded-full border border-line bg-card p-1 shadow-[0_1px_2px_rgb(13_14_17/0.04)]"
          >
            <Link
              href="/blog"
              className="rounded-full px-4 py-1.5 text-sm font-medium text-ink-muted transition-colors duration-200 hover:bg-card-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              Articles
            </Link>
            <span
              aria-current="page"
              className="rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-canvas"
            >
              Today I Learned
            </span>
          </nav>
        </div>

        {tils.length === 0 ? (
          <p className="mt-16 border-t border-line pt-8 text-ink-muted">
            No notes yet. Check back soon.
          </p>
        ) : (
          <ol className="mt-16 grid max-w-3xl gap-0">
            {tils.map(({ slug, frontmatter }) => (
              <li key={slug} className="border-t border-line py-7">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] text-ink-subtle">
                  <time dateTime={frontmatter.date}>{frontmatter.date}</time>
                  <span aria-hidden="true">·</span>
                  <span>1 min read</span>
                  {frontmatter.draft ? (
                    <span className="rounded-full bg-lilac/60 px-2 py-0.5 text-ink">
                      Draft
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-3 text-xl font-semibold md:text-2xl">
                  <Link
                    href={`/til/${slug}`}
                    className="transition-colors hover:text-brand"
                  >
                    {frontmatter.title}
                  </Link>
                </h2>

                <p className="mt-3 leading-7 text-ink-muted">
                  {frontmatter.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <ul className="flex flex-wrap gap-2" aria-label="Tags">
                    {frontmatter.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-ink-subtle"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <TextLink href={`/til/${slug}`}>
                    Read note
                    <span className="sr-only">: {frontmatter.title}</span>
                  </TextLink>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </Section>
  );
}
