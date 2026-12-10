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

        <ol className="mt-12 max-w-3xl space-y-12">
          {experience.entries.map((entry) => (
            <li key={entry.organisation}>
              <h2 className="h3">{entry.organisation}</h2>
              <p className="mt-1 text-sm font-medium text-ink">{entry.role}</p>
              <p className="text-sm text-ink-muted">{entry.meta}</p>

              <div className="mt-4 space-y-4 body">
                {entry.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {"links" in entry && entry.links && (
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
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

        <div className="mt-16 max-w-3xl">
          <h2 className="h3">Equipment I have worked on</h2>
          <p className="mt-4 body">{experience.equipment}</p>
          <p className="mt-4 text-sm text-ink-muted">
            {experience.placementNote}
          </p>
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="h3">Education</h2>
          <ul className="mt-5 space-y-5">
            {experience.education.map((item) => (
              <li key={item.qualification}>
                <p className="font-medium text-ink">{item.qualification}</p>
                <p className="text-sm text-ink-muted">
                  {item.institution} · {item.years}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
