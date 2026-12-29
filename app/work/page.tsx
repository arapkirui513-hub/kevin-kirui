import type { Metadata } from "next";

import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";
import { otherWork } from "@/components/case-study/other-work";
import { TextLink } from "@/components/ui/TextLink";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { getPublishedCaseStudies } from "@/lib/case-studies";
import { site } from "@/data/site";
import { socialMetadata } from "@/lib/page-metadata";

const title = "Work | Kevin Kirui – Healthcare AI Systems";
const description =
  "Selected healthcare AI, clinical workflow, and data systems projects by Kevin Kirui.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  alternates: {
    canonical: `${site.url}/work`,
  },
  ...socialMetadata({ title, description, path: "/work" }),
};

export default function WorkPage() {
  const projects = getPublishedCaseStudies().map(
    (study) => study.frontmatter
  );

  return (
    <Section spacing="spacious">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow={site.work.eyebrow}
          title={site.work.title}
          description={site.work.description}
          className="mb-14 md:mb-16"
        />

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((project) => (
            <CaseStudyCard
              key={project.slug}
              project={project}
              headingAs="h2"
            />
          ))}
        </div>

        {otherWork.length > 0 && (
          <div className="mt-20 border-t border-line pt-14 md:mt-24 md:pt-16">
            <h2 className="h3">Other work</h2>

            <ul
              className={
                otherWork.length === 1
                  ? "mt-6 grid max-w-2xl gap-4"
                  : "mt-6 grid gap-4 md:grid-cols-2 md:gap-6"
              }
            >
              {otherWork.map((item) => (
                <li
                  key={item.repository}
                  className="flex flex-col rounded-card border border-line bg-card p-6"
                >
                  <h3 className="text-base font-semibold text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>

                  <p className="mt-3 text-xs font-medium text-ink-subtle">
                    {item.stack.join(" · ")}
                  </p>

                  <TextLink
                    href={item.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-5"
                  >
                    View on GitHub
                    <span className="sr-only">: {item.title}</span>
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </Section>
  );
}
