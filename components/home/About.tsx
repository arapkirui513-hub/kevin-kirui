import Section from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { TechStack } from "@/components/home/TechStack";

import { home } from "@/data/home";

export function About() {
  return (
    <Section id="about">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <h2 className="h2">{home.aboutPreview.eyebrow}</h2>
          </div>

          <div>
            <p className="body-lg text-ink-muted">
              {home.aboutPreview.description}
            </p>

            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {home.aboutPreview.principles.map((principle) => (
                <li
                  key={principle}
                  className="flex gap-3 text-sm font-medium text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {principle}
                </li>
              ))}
            </ul>

            <p className="mt-7 border-l-2 border-brand/40 pl-4 text-sm leading-relaxed text-ink-muted">
              {home.aboutPreview.direction}
            </p>

            <TextLink
              href={home.aboutPreview.cta.href}
              className="mt-8"
            >
              {home.aboutPreview.cta.label}
            </TextLink>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-12 md:mt-20 md:pt-16">
          <TechStack />
        </div>
      </Container>
    </Section>
  );
}
