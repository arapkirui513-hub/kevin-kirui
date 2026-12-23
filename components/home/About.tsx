import Section from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { TechStack } from "@/components/home/TechStack";

import { home } from "@/data/home";

export function About() {
  return (
    <Section id="about" spacing="compact">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label">{home.aboutPreview.eyebrow}</p>
            <h2 className="h2 mt-2">{home.aboutPreview.title}</h2>
          </div>

          <TextLink href={home.aboutPreview.cta.href}>
            {home.aboutPreview.cta.label}
          </TextLink>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {home.aboutPreview.principles.map((principle) => (
            <li
              key={principle.title}
              className="rounded-card border border-line bg-card p-5"
            >
              <h3 className="text-sm font-semibold text-ink">
                {principle.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {principle.detail}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 border-t border-line pt-10">
          <TechStack />
        </div>
      </Container>
    </Section>
  );
}
