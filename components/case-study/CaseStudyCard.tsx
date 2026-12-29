import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";

import type { CaseStudyFrontmatter } from "@/types/case-study";

import { projectCopy, projectImage } from "./project-copy";

type CaseStudyCardProps = {
  project: CaseStudyFrontmatter;
  headingAs?: "h2" | "h3";
};

export function CaseStudyCard({
  project,
  headingAs: Heading = "h3",
}: CaseStudyCardProps) {
  const copy = projectCopy[project.slug];
  const image = projectImage(project.slug, project.featuredImage);
  const href = `/work/${project.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-card shadow-[0_1px_2px_rgb(13_14_17/0.04)] transition-shadow duration-300 hover:shadow-[0_1px_2px_rgb(13_14_17/0.04),0_16px_40px_-20px_rgb(13_14_17/0.25)]">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-[16/9] overflow-hidden border-b border-line bg-card-strong"
        style={{ backgroundColor: image.background }}
      >
        {/* Wide screenshots fill the frame from the top; images with a
            panel background (square diagrams) are shown whole. */}
        <Image
          src={image.src}
          alt={copy?.imageAlt ?? project.title}
          width={image.width}
          height={image.height}
          sizes="(min-width: 768px) 36rem, 100vw"
          className={clsx(
            "h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
            image.background ? "object-contain" : "object-cover object-top"
          )}
        />
      </Link>

      <div className="flex flex-1 flex-col p-7 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="label">
            {project.category} · {project.year}
          </p>
          {copy?.status ? <StatusBadge status={copy.status} /> : null}
        </div>

        <Heading className="h3 mt-3">
          <Link href={href} className="transition-colors hover:text-brand">
            {project.title}
          </Link>
        </Heading>

        {copy && (
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            <span className="font-semibold text-ink">My role:</span>{" "}
            {copy.contribution}
          </p>
        )}

        <p className="body mt-3 text-ink-muted">
          {copy?.summary ?? project.summary}
        </p>

        <TextLink href={href} className="mt-auto pt-6">
          Read the case study
          <span className="sr-only">: {project.title}</span>
        </TextLink>
      </div>
    </article>
  );
}
