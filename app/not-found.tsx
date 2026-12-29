import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeartbeatDivider } from "@/components/ui/HeartbeatDivider";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found.",
};

const quickLinks = [
  {
    href: "/work",
    title: "Case Studies",
    description: "Clinical data pipelines, HL7 FHIR systems, and bounded AI prototypes.",
  },
  {
    href: "/about",
    title: "Clinical Background",
    description: "Biomedical engineering training across 3 Kenyan referral hospitals.",
  },
  {
    href: "/blog",
    title: "Technical Blog",
    description: "Deep dives on zero-PHI architecture, cancellation, and hospital workflows.",
  },
  {
    href: "/contact",
    title: "Get in Touch",
    description: "Book a 30-minute intro call or send a direct message.",
  },
] as const;

export default function NotFound() {
  return (
    <Section spacing="spacious">
      <Container>
        <div className="max-w-2xl">
          <p className="label">
            Error 404 · Route not found
          </p>

          <h1 className="h1 mt-3">This page could not be found.</h1>

          <p className="body-lg mt-4 text-ink-muted">
            The URL may have moved or been mistyped. You can head back to the
            homepage or jump straight into the case studies and clinical notes
            below.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/">Back to Home</Button>
            <Button href="/work" variant="secondary">
              View Case Studies
            </Button>
          </div>
        </div>

        <HeartbeatDivider className="my-12" />

        <nav aria-label="Suggested pages">
          <ul className="grid gap-4 sm:grid-cols-2">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group block h-full rounded-card border border-line bg-card p-5 transition-colors duration-200 hover:border-brand"
                >
                  <span className="flex items-center justify-between text-base font-semibold text-ink transition-colors group-hover:text-brand">
                    {item.title}
                    <span
                      aria-hidden="true"
                      className="text-brand transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      &rarr;
                    </span>
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </Section>
  );
}
