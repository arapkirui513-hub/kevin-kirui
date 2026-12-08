import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { site } from "@/data/site";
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
  openGraph: {
    title,
    description,
    url: "/til",
    type: "website",
    images: [
      {
        url: site.seo.defaultImage,
        width: 1200,
        height: 630,
        alt: `${title} | ${site.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [site.seo.defaultImage],
  },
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

          <p className="mt-6 max-w-2xl text-lg leading-8 opacity-75">
            Small things I learned while building, written down so I
            remember them. For longer write-ups, see the{" "}
            <Link href="/blog" className="underline underline-offset-4">
              blog
            </Link>
            .
          </p>
        </div>

        {tils.length === 0 ? (
          <p className="mt-16 border-t border-current/10 pt-8 opacity-75">
            No notes yet. Check back soon.
          </p>
        ) : (
          <ol className="mt-16 grid max-w-3xl gap-0">
            {tils.map(({ slug, frontmatter }) => (
              <li key={slug} className="border-t border-current/10 py-7">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em] opacity-60">
                  <time dateTime={frontmatter.date}>{frontmatter.date}</time>
                  {frontmatter.draft ? (
                    <span className="rounded-full bg-lilac/60 px-2 py-0.5 text-ink">
                      Draft
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-3 text-xl font-semibold md:text-2xl">
                  <Link
                    href={`/til/${slug}`}
                    className="transition-opacity hover:opacity-70"
                  >
                    {frontmatter.title}
                  </Link>
                </h2>

                <p className="mt-3 leading-7 opacity-75">
                  {frontmatter.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                  {frontmatter.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-current/10 px-3 py-1 font-mono text-xs opacity-70"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </Section>
  );
}
