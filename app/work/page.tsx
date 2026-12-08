import type { Metadata } from "next";

import { CaseStudyCard } from "@/components/case-study/CaseStudyCard";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { getPublishedCaseStudies } from "@/lib/case-studies";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Work | Kevin Kirui – Healthcare AI Systems",
  },
  description:
    "Selected healthcare AI, clinical workflow, and data systems projects by Kevin Kirui.",
  alternates: {
    canonical: `${site.url}/work`,
  },
  openGraph: {
    title: "Work | Kevin Kirui – Healthcare AI Systems",
    description:
      "Selected healthcare AI, clinical workflow, and data systems projects by Kevin Kirui.",
    url: `${site.url}/work`,
    type: "website",
  },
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
            <CaseStudyCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
