import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

import { projectCopy, projectImage } from "@/components/case-study/project-copy";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";

import { home } from "@/data/home";
import { getPublishedCaseStudies } from "@/lib/case-studies";

export function FeaturedWork() {
  const publishedStudies = getPublishedCaseStudies();
  const studyBySlug = new Map(
    publishedStudies.map((study) => [study.frontmatter.slug, study.frontmatter]),
  );

  const cards = home.featuredWork.cards.filter((card) =>
    studyBySlug.has(card.slug),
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
            View all {publishedStudies.length} case studies
          </TextLink>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const frontmatter = studyBySlug.get(card.slug)!;
            const copy = projectCopy[card.slug];
            const image = projectImage(card.slug, frontmatter.featuredImage);
            const href = `/work/${card.slug}`;
            const isFeatured = card.slug === "kenya-health-dashboard";

            const showLiveDemo = Boolean(frontmatter.demo && !copy?.hideLiveBadge);

            return (
              <article
                key={card.slug}
                className={clsx(
                  "group flex h-full flex-col overflow-hidden rounded-card border border-line bg-card transition-all duration-200 hover:border-line-strong hover:shadow-[0_12px_32px_-20px_rgb(15_23_42/0.25)]",
                  isFeatured &&
                    "md:col-span-2 lg:col-span-3 md:grid md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]",
                )}
              >
                <Link
                  href={href}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={clsx(
                    "block overflow-hidden border-b border-line bg-card-strong",
                    isFeatured
                      ? "aspect-[16/10] md:aspect-auto md:h-full md:border-b-0 md:border-r"
                      : "aspect-[16/9]",
                  )}
                  style={{ backgroundColor: image.background }}
                >
                  <Image
                    src={image.src}
                    alt={copy?.imageAlt ?? frontmatter.title}
                    width={image.width}
                    height={image.height}
                    sizes={
                      isFeatured
                        ? "(min-width: 1024px) 42rem, (min-width: 768px) 55vw, 100vw"
                        : "(min-width: 1024px) 23rem, (min-width: 768px) 34rem, 100vw"
                    }
                    className={clsx(
                      "h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                      image.background ? "object-contain" : "object-cover object-top",
                    )}
                  />
                </Link>

                <div
                  className={clsx(
                    "flex flex-1 flex-col p-6 md:p-7",
                    isFeatured && "md:justify-center lg:p-8",
                  )}
                >
                  {copy?.status ? (
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <StatusBadge status={copy.status} />
                    </div>
                  ) : null}

                  <h3
                    className={clsx(
                      "font-semibold leading-snug text-ink",
                      isFeatured ? "text-xl md:text-2xl" : "text-lg",
                    )}
                  >
                    <Link
                      href={href}
                      className="transition-colors hover:text-brand"
                    >
                      {frontmatter.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {frontmatter.summary}
                  </p>

                  <p className="mt-4 rounded-md border border-line bg-canvas px-3 py-2 font-mono text-xs text-ink">
                    {card.proof}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
                    <TextLink href={href}>
                      Read case study
                      <span className="sr-only">: {frontmatter.title}</span>
                    </TextLink>

                    {showLiveDemo && frontmatter.demo ? (
                      <TextLink
                        href={frontmatter.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open live dashboard
                        <span className="sr-only"> (opens in a new tab)</span>
                      </TextLink>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
