import { TextLink } from "@/components/ui/TextLink";

import type { CaseStudy } from "@/types/case-study";

import { projectCopy as featuredCopy } from "./project-copy";

type CaseStudyCardProps = {
  caseStudy: CaseStudy;
};

export function CaseStudyCard({
  caseStudy,
}: CaseStudyCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[var(--radius-lg)] border border-black/10 bg-white p-8 transition-shadow duration-200 hover:shadow-md">
      <p className="label">
        {caseStudy.category} · {caseStudy.year}
      </p>

      <h3 className="mt-4 min-h-[4rem] h2">
  {caseStudy.title}
</h3>

      {featuredCopy[caseStudy.slug] && (
        <p className="label mt-4 text-black/60">
          My role: {featuredCopy[caseStudy.slug].contribution}
        </p>
      )}

      <p className="body mt-4 text-black/70">
        {featuredCopy[caseStudy.slug]?.summary ?? caseStudy.summary}
      </p>

      <TextLink
        href={`/work/${caseStudy.slug}`}
        className="mt-auto pt-8"
      >
        {caseStudy.title}
      </TextLink>
    </article>
  );
}
