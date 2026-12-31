import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { MDXContent } from "@/components/mdx/MDXContent";
import { ReadingProgress } from "@/components/reading/ReadingProgress";
import {
  MobileTableOfContents,
  TableOfContents,
} from "@/components/reading/TableOfContents";
import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";
import { projectCopy, projectImage } from "@/components/case-study/project-copy";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";
import { Button } from "@/components/ui/Button";

import { site } from "@/data/site";
import {
  getPublishedCaseStudies,
  getPublishedCaseStudyBySlug,
} from "@/lib/case-studies";

import {
  articleSchema,
  sectionBreadcrumbSchema,
  serializeJsonLd,
  softwareSourceCodeSchema,
} from "@/lib/structured-data";
import { extractHeadings } from "@/lib/toc";

export const dynamicParams = false;

type CaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getPublishedCaseStudies().map((caseStudy) => ({
    slug: caseStudy.frontmatter.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;

  const caseStudy = getPublishedCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    };
  }

  // Without its own ogImage, the image comes from ./opengraph-image.tsx.
  const ogImage = caseStudy.frontmatter.ogImage;

  return {
    title: caseStudy.frontmatter.title,
    description: caseStudy.frontmatter.summary,

    alternates: {
      canonical: `/work/${caseStudy.frontmatter.slug}`,
    },

    openGraph: {
      title: caseStudy.frontmatter.title,
      description: caseStudy.frontmatter.summary,
      siteName: site.name,
      locale: "en_US",
      url: `/work/${caseStudy.frontmatter.slug}`,
      type: "article",
      publishedTime: caseStudy.frontmatter.date,
      tags: [...caseStudy.frontmatter.tags],
      ...(ogImage && {
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: caseStudy.frontmatter.title,
          },
        ],
      }),
    },

    twitter: {
      card: "summary_large_image",
      title: caseStudy.frontmatter.title,
      description: caseStudy.frontmatter.summary,
      ...(ogImage && {
        images: [
          {
            url: ogImage,
            alt: caseStudy.frontmatter.title,
          },
        ],
      }),
    },
  };
}

export default async function CaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;

  const caseStudy = getPublishedCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const article = articleSchema(caseStudy.frontmatter);
  const softwareCode = softwareSourceCodeSchema(caseStudy.frontmatter);
  const breadcrumb = sectionBreadcrumbSchema(
    "Work",
    "/work",
    caseStudy.frontmatter.title,
    caseStudy.frontmatter.slug,
  );
  const image = projectImage(slug, caseStudy.frontmatter.featuredImage);
  const copy = projectCopy[slug];
  const headings = extractHeadings(caseStudy.source);

  const relatedProjects = getPublishedCaseStudies()
    .map((study) => study.frontmatter)
    .filter((project) => project.slug !== slug)
    .slice(0, 2);

  return (
    <>
      <ReadingProgress />

      <Section spacing="spacious">
        <Container>
          <TextLink
            href="/work"
            showArrow={false}
            className="mb-8 inline-flex"
          >
            ← Back to Work
          </TextLink>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(article),
            }}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(softwareCode),
            }}
          />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(breadcrumb),
            }}
          />

          <SectionHeading
            as="h1"
            eyebrow={caseStudy.frontmatter.category}
            title={caseStudy.frontmatter.title}
            description={caseStudy.frontmatter.summary}
          />

          {copy?.headerNote && (
            <p className="mt-4 text-sm font-medium text-ink-muted">
              {copy.headerNote}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            {copy?.status ? <StatusBadge status={copy.status} /> : null}

            {caseStudy.frontmatter.demo && (
              <TextLink
                href={caseStudy.frontmatter.demo}
                target="_blank"
                rel="noreferrer"
              >
                {copy?.demoLabel ?? "View Live Demo"}
              </TextLink>
            )}

            <TextLink
              href={caseStudy.frontmatter.repository}
              target="_blank"
              rel="noreferrer"
            >
              View Source Code
            </TextLink>
          </div>

          <figure className="mt-12">
            <div
              className="overflow-hidden rounded-panel border border-line bg-card-strong shadow-[0_1px_2px_rgb(13_14_17/0.04),0_12px_32px_-16px_rgb(13_14_17/0.18)]"
              style={{ backgroundColor: image.background }}
            >
              {/* Height cap keeps square images (e.g. a workflow diagram) from
                  towering; wide screenshots never reach it. */}
              <Image
                src={image.src}
                alt={caseStudy.frontmatter.title}
                width={image.width}
                height={image.height}
                preload
                className="mx-auto h-auto max-h-[36rem] w-auto max-w-full"
              />
            </div>

            {copy?.heroCaption ? (
              <figcaption className="mt-3 text-sm leading-relaxed text-ink-muted">
                {copy.heroCaption}
              </figcaption>
            ) : null}
          </figure>

          <div className="mt-16 border-t border-line pt-12">
            <h2 className="label mb-6">
              Project Overview
            </h2>

            <dl className="grid gap-6 sm:grid-cols-3">
              <div className="flex flex-col-reverse rounded-card border border-line bg-card px-6 py-5">
                <dt className="label mt-3">
                  Year
                </dt>
                <dd className="font-display text-3xl font-semibold leading-none tracking-tight text-ink">
                  {caseStudy.frontmatter.year}
                </dd>
              </div>

              <div className="flex flex-col-reverse rounded-card border border-line bg-card px-6 py-5">
                <dt className="label mt-3">
                  Status
                </dt>
                <dd className="font-display text-3xl font-semibold leading-none tracking-tight text-ink">
                  {copy?.status ?? caseStudy.frontmatter.status}
                </dd>
              </div>

              <div className="flex flex-col-reverse rounded-card border border-line bg-card px-6 py-5">
                <dt className="label mt-3">
                  Reading Time
                </dt>
                <dd className="font-display text-3xl font-semibold leading-none tracking-tight text-ink">
                  {caseStudy.frontmatter.readingTime}
                </dd>
              </div>
            </dl>

            <div className="mt-12">
              <h3 className="label mb-4">
                Technologies & Topics
              </h3>

              <div className="flex flex-wrap gap-3">
                {caseStudy.frontmatter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-medium text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="my-16 border-t border-line" />

            <MobileTableOfContents headings={headings} />

            <div className="mt-8 grid gap-16 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_260px]">
              <div className="min-w-0">
                <MDXContent source={caseStudy.source} />
              </div>

              <TableOfContents headings={headings} />
            </div>

            <div className="mt-20 rounded-panel border border-tint-border bg-tint p-8 sm:p-10">
              <div className="max-w-2xl">
                <p className="label">Next Steps</p>
                <h2 className="h2 mt-2 text-ink">
                  Need resilient clinical data pipelines or workflow automation?
                </h2>
                <p className="body mt-3 text-ink-muted">
                  I help health-tech teams and hospital systems bridge clinical operations with bounded, zero-PHI backend engineering.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contact">
                  Discuss a Project or Role
                </Button>
                <Button
                  href="https://calendly.com/kiruikevin388/intro-call"
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a 30-Min Call
                </Button>
              </div>
            </div>

            <div className="mt-24 border-t border-line pt-16">
              <SectionHeading
                eyebrow="Continue Exploring"
                title="More Case Studies"
                description="Explore additional healthcare AI and clinical workflow design projects."
                className="mb-12"
              />

              <div className="grid gap-8 md:grid-cols-2">
                {relatedProjects.map((project) => (
                  <CaseStudyCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
