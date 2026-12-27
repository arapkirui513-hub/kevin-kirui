import type { Metadata } from "next";

import { site } from "@/data/site";
import { socialMetadata } from "@/lib/page-metadata";
import { CvDownloads } from "@/components/cv/CvDownloads";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";

const description =
  "Contact Kevin Kirui about healthcare workflows, AI systems, product thinking, and healthcare technology projects.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: {
    canonical: `${site.url}/contact`,
  },
  ...socialMetadata({
    title: `Contact | ${site.name}`,
    description,
    path: "/contact",
  }),
};

export default function ContactPage() {
  return (
    <Section spacing="spacious">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Have a clinical workflow problem worth solving?"
          description="I work with founders and Heads of Product at early-stage health-tech companies who need clinical workflows translated into specs their engineering team can build from. If that's the kind of problem you're facing, I'd like to hear from you."
        />

        <div className="mt-10 rounded-panel border border-line bg-card p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-7">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="relative flex h-3 w-3 shrink-0 items-center justify-center"
            >
              <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600 ring-4 ring-emerald-500/20" />
            </span>
            <h2 className="h3 whitespace-nowrap">Available now</h2>
          </div>
          <p className="mt-3 body text-ink-muted md:mt-0 md:max-w-2xl">
            Open to full-time roles in healthcare AI, backend and data
            engineering, and biomedical engineering. Based in Nairobi (EAT / UTC+3), giving seamless overlap with UK/Europe afternoons and US East Coast mornings. Experienced working asynchronously with remote teams.
          </p>
        </div>

        {/* Desktop: call card + link cards on the left, form on the right,
            top-aligned so nothing stretches. Mobile (DOM order): call card,
            form, link cards. */}
        <div className="mt-12 grid gap-6 md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-8">
          <div className="rounded-panel border border-line bg-card p-7 md:p-8">
            <h2 className="h3">Book a 30-minute intro call</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Have a workflow, product, or healthcare AI problem you want to
              discuss? Grab a time directly on my calendar.
            </p>
            <TextLink
              href="https://calendly.com/kiruikevin388/intro-call"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5"
            >
              Book a call
            </TextLink>
          </div>

          <div className="rounded-panel border border-line bg-card p-7 md:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="h3">Send a message</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Quickest way to reach me. A real message sent from here lands
              directly in my inbox.
            </p>
            <ContactForm />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-card border border-line bg-card p-5 sm:col-span-2">
              <h2 className="text-base font-semibold text-ink">Email</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Best for a first message: a short description of the problem
                and where the project stands.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <TextLink
                  href={`mailto:${site.author.email}`}
                  className="break-all"
                >
                  {site.author.email}
                </TextLink>
                <CopyEmailButton email={site.author.email} />
              </div>
            </div>

            <div className="flex flex-col rounded-card border border-line bg-card p-5">
              <h2 className="text-base font-semibold text-ink">LinkedIn</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Background, clinical placements, and direct messaging.
              </p>
              <TextLink
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4"
              >
                Connect on LinkedIn
              </TextLink>
            </div>

            <div className="flex flex-col rounded-card border border-line bg-card p-5">
              <h2 className="text-base font-semibold text-ink">GitHub</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Source code, test suites, and technical repositories.
              </p>
              <TextLink
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4"
              >
                View GitHub Projects
              </TextLink>
            </div>

            <CvDownloads
              headingLevel="h2"
              className="sm:col-span-2"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
