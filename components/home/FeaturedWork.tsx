import { ProjectBlock } from "@/components/case-study/ProjectBlock";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";

import { home } from "@/data/home";
import { getPublishedCaseStudies } from "@/lib/case-studies";

export function FeaturedWork() {
  // Full frontmatter (not CaseStudy) so the blocks get featuredImage and
  // clinicalSetting.
  const projects = getPublishedCaseStudies()
    .map((study) => study.frontmatter)
    .filter((frontmatter) => frontmatter.featured)
    .sort(
      (a, b) =>
        (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity)
    );

  return (
    <Section id="projects">
      <Container>
        <div className="max-w-2xl">
          <p className="label">{home.featuredWork.eyebrow}</p>

          <h2 className="h2 mt-4">{home.featuredWork.title}</h2>

          <p className="body-lg mt-4 text-ink-muted">
            {home.featuredWork.description}
          </p>
        </div>

        <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
          {projects.map((project) => (
            <ProjectBlock key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
