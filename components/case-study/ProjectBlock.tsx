import Image from "next/image";
import Link from "next/link";

import { LiveBadge } from "@/components/ui/LiveBadge";
import { TextLink } from "@/components/ui/TextLink";

import type { CaseStudyFrontmatter } from "@/types/case-study";

import { projectCopy, projectImage } from "./project-copy";

type ProjectBlockProps = {
  project: CaseStudyFrontmatter;
};

type Field = {
  term: string;
  value: string | undefined;
  todo: string;
  /** false hides the row everywhere, including development. */
  show?: boolean;
};

const isDev = process.env.NODE_ENV === "development";

export function ProjectBlock({ project }: ProjectBlockProps) {
  const copy = projectCopy[project.slug];
  const image = projectImage(project.slug, project.featuredImage);
  const href = `/work/${project.slug}`;

  const fields: Field[] = [
    {
      term: "Overview",
      value: project.summary,
      todo: "TODO: summary in frontmatter",
    },
    {
      term: "Clinical setting",
      value: project.clinicalSetting?.trim(),
      todo: "TODO: clinicalSetting in frontmatter",
    },
    {
      term: "What I built",
      value: copy?.contribution,
      todo: "TODO: add to project-copy.ts",
    },
    {
      term: "Result",
      value: copy?.result ?? copy?.summary,
      todo: "TODO: add to project-copy.ts",
      show: copy?.measuredResult === true,
    },
  ];

  return (
    <article className="grid items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-16">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="group flex aspect-[16/10] items-center justify-center overflow-hidden rounded-panel border border-line bg-card-strong shadow-[0_1px_2px_rgb(13_14_17/0.04),0_12px_32px_-16px_rgb(13_14_17/0.18)]"
        style={{ backgroundColor: image.background }}
      >
        <Image
          src={image.src}
          alt={copy?.imageAlt ?? project.title}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 34rem, 100vw"
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </Link>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="label">
            {project.category} · {project.year}
          </p>
          {project.demo && !copy?.hideLiveBadge && <LiveBadge />}
        </div>

        <h3 className="h3 mt-3 md:text-[1.625rem]">{project.title}</h3>

        {copy?.highlights && copy.highlights.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {copy.highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line bg-card px-3 py-1 font-mono text-xs font-medium text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        <dl className="mt-6 space-y-5">
          {fields.map((field) => {
            // Empty fields are hidden in production; in development they
            // show a muted TODO so gaps are easy to spot.
            if (field.show === false) return null;
            if (!field.value && !isDev) return null;

            return (
              <div key={field.term}>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                  {field.term}
                </dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">
                  {field.value || (
                    <span className="italic text-ink-subtle">{field.todo}</span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>

        <TextLink href={href} className="mt-8">
          Read the case study
          <span className="sr-only">: {project.title}</span>
        </TextLink>
      </div>
    </article>
  );
}
