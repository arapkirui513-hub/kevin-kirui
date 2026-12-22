import type { Metadata } from "next";

import { site } from "@/data/site";
import { socialMetadata } from "@/lib/page-metadata";
import { experience } from "@/data/experience";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

const description =
  "Kevin Kirui's experience: a backend AI engineering internship at FlyRank AI and supervised biomedical engineering placements at three Kenyan referral hospitals.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  alternates: {
    canonical: `${site.url}/experience`,
  },
  ...socialMetadata({
    title: `Experience | ${site.name}`,
    description,
    path: "/experience",
  }),
};

export default function ExperiencePage() {
  return (
    <Section spacing="spacious">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Experience"
          title="Experience"
          description={experience.intro}
          divider="heartbeat"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
          <ol className="space-y-6">
            {experience.entries.map((entry) => (
              <li
                key={entry.organisation}
                className="rounded-panel border border-line bg-card p-6 md:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 className="h3">{entry.organisation}</h2>
                  <p className="font-mono text-xs text-ink-subtle">
                    {entry.meta}
                  </p>
                </div>

                <p className="mt-1 text-sm font-medium text-brand">
                  {entry.role}
                </p>

                <div className="mt-4 space-y-4 body text-ink">
                  {entry.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {"links" in entry && entry.links && (
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4">
                    {entry.links.map((link) => (
                      <TextLink
                        key={link.href}
                        href={link.href}
                        {...("external" in link && link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                        {"external" in link && link.external && (
                          <span className="sr-only"> (opens in a new tab)</span>
                        )}
                      </TextLink>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>

          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="rounded-panel border border-line bg-card p-6 md:p-7">
              <h2 className="h3">Education</h2>
              <ul className="mt-5 space-y-5">
                {experience.education.map((item) => (
                  <li key={item.qualification}>
                    <p className="font-medium text-ink">{item.qualification}</p>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {item.institution} · {item.years}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-panel border border-line bg-card p-6 md:p-7">
              <h2 className="h3">Equipment I have worked on</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink">
                {experience.equipment}
              </p>
              <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                {experience.placementNote}
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
