import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";

import { home } from "@/data/home";
import { getPublishedCaseStudies } from "@/lib/case-studies";

export function FeaturedWork() {
  const publishedSlugs = new Set(
    getPublishedCaseStudies().map((study) => study.frontmatter.slug),
  );

  const cards = home.featuredWork.cards.filter((card) =>
    publishedSlugs.has(card.slug),
  );

  return (
    <Section id="projects">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label">{home.featuredWork.eyebrow}</p>
            <h2 className="h2 mt-2">{home.featuredWork.title}</h2>
          </div>

          <TextLink href={home.featuredWork.allLink.href}>
            {home.featuredWork.allLink.label}
          </TextLink>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.slug}
              className="flex h-full flex-col rounded-card border border-line bg-card p-6 transition-colors duration-200 hover:border-line-strong md:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold leading-snug text-ink">
                  {card.title}
                </h3>
                <StatusBadge status={card.status} />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {card.summary}
              </p>

              <p className="mt-4 rounded-md border border-line bg-canvas px-3 py-2 font-mono text-xs text-ink">
                {card.proof}
              </p>

              <div className="mt-auto pt-5">
                <TextLink href={`/work/${card.slug}`}>
                  Read case study
                  <span className="sr-only">: {card.title}</span>
                </TextLink>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
