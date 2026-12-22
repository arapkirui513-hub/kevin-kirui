import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { site } from "@/data/site";
import { socialMetadata } from "@/lib/page-metadata";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CvDownloads } from "@/components/cv/CvDownloads";
import { Certificates } from "@/components/certificates/Certificates";

const description =
  "About Kevin Kirui, a Healthcare AI Product Systems Specialist building toward Clinical Systems Architect work across clinical workflows, predictive hospital maintenance, and smart clinical infrastructure.";

const directionPillars = [
  {
    title: "Smart clinical infrastructure",
    body: "Connecting medical device logs, maintenance records, and FHIR-based clinical data into clean, auditable operational pipelines that replace scattered spreadsheets and paper forms.",
  },
  {
    title: "Predictive hospital maintenance",
    body: "Helping biomedical engineering teams move from reacting to sudden breakdowns toward spotting repeat failures, overdue preventive maintenance, and equipment downtime risk early.",
  },
  {
    title: "Reliable clinical alert workflows",
    body: "Building escalation and triage systems where critical warnings carry clear context, reach the right person on time, and leave a measurable trail from signal to action.",
  },
] as const;

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: {
    canonical: `${site.url}/about`,
  },
  ...socialMetadata({
    title: `About | ${site.name}`,
    description,
    path: "/about",
  }),
};

export default function AboutPage() {
  return (
    <Section spacing="spacious">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row-reverse sm:items-start sm:justify-between">
          <Image
            src={site.author.headshot}
            alt={site.author.name}
            width={176}
            height={176}
            priority
            className="h-32 w-32 shrink-0 rounded-full border-4 border-lilac object-cover sm:h-40 sm:w-40 lg:h-44 lg:w-44"
          />

          <SectionHeading
            as="h1"
            eyebrow="About"
            title="Healthcare AI Product Systems Specialist"
            description="I trace where hospital work slows down, from vague equipment fault reports to clinical warnings that wait too long, and turn those gaps into structured software."
            divider="heartbeat"
          />
        </div>

        <div className="mt-12 max-w-3xl space-y-6 body">
          <p>
            My foundation is biomedical engineering. I earned a Diploma in Biomedical Engineering (Upgrading) from Kenya Medical Training College (KMTC), with supervised placements at Tenwek Hospital, Kenyatta National Hospital, and Kisii Teaching and Referral Hospital. Working hands-on with patient monitors, ventilators, infusion pumps, and mobile X-ray units taught me to look past the device itself and find the exact handoff where a hospital process breaks down.
          </p>

          <p>
            To build software for those problems, I trained in backend and AI engineering, most recently as a Backend AI Engineering Intern at FlyRank AI, building APIs, data pipelines, and bounded AI workflows in Python, FastAPI, Node.js, and PostgreSQL.
          </p>

          <p>
            My projects put that bridge to work. The{" "}
            <Link
              href="/work/clinical-workflow-signal-audit"
              className="underline underline-offset-4"
            >
              Clinical Workflow Signal Audit
            </Link>{" "}
            measures how long ICU warnings take to reach action and where escalations stall (using simulated data, not a real hospital). The{" "}
            <Link
              href="/work/kenya-health-dashboard"
              className="underline underline-offset-4"
            >
              Kenya Health Facilities Dashboard
            </Link>{" "}
            brings together public records for 10,483 facilities across all 47 counties to surface regional gaps and expose a public API. And{" "}
            <Link
              href="/work/maintenance-triage"
              className="underline underline-offset-4"
            >
              Maintenance Triage
            </Link>{" "}
            is a prototype that turns free-text fault reports into the structured details a technician needs before starting. I also broke down this workflow in{" "}
            <Link
              href="/blog/keeping-hospital-equipment-in-service"
              className="underline underline-offset-4"
            >
              When a Medical Device Breaks, Where Does the Workflow Break?
            </Link>
            .
          </p>
        </div>

        <section
          aria-labelledby="where-im-heading"
          className="mt-16 max-w-4xl rounded-panel border border-line bg-card p-7 md:p-9"
        >
          <p className="label">Direction</p>
          <h2 id="where-im-heading" className="h2 mt-3">
            Where I&apos;m heading
          </h2>

          <p className="mt-4 max-w-3xl body text-ink">
            My goal is to grow into a{" "}
            <strong className="font-semibold text-ink">
              Clinical Systems Architect
            </strong>
            , designing the software and data infrastructure that keeps hospital equipment reliable and clinical workflows moving without hidden handoff delays.
          </p>

          <p className="mt-3 max-w-3xl body text-ink-muted">
            Right now, I work between clinical operations and engineering by building tested prototypes and data pipelines. Over the next few years, I am working toward designing and leading production systems for health-tech teams and hospitals across three areas:
          </p>

          <ul className="mt-7 grid gap-4 md:grid-cols-3">
            {directionPillars.map((pillar) => (
              <li
                key={pillar.title}
                className="rounded-card border border-line bg-card-strong p-5"
              >
                <h3 className="text-base font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {pillar.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button href="/contact">Let&apos;s Talk</Button>
          </div>
        </section>

        <aside className="mt-10 max-w-4xl rounded-card border border-line bg-card p-6 md:p-7">
          <h2 className="text-base font-semibold text-ink">
            For hospital biomedical engineering teams
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            During my supervised hospital placements, I carried out preventive maintenance, fault-finding, and maintenance record checks across ICU, theatre, radiology, and outpatient departments. At Tenwek Hospital, I also helped organise refresher sessions for nurses on blood pressure (BP) cuff selection and oxygen sensor (SpO2) cable handling and cleaning, along with a visual bedside guide. My{" "}
            <a
              href="/cv/Kevin-Kirui-Biomedical-Engineering-CV.pdf"
              className="font-medium text-ink underline underline-offset-4 hover:text-brand"
            >
              biomedical engineering CV (PDF)
            </a>{" "}
            has the full placement and equipment breakdown.
          </p>
        </aside>

        <div className="mt-16 max-w-4xl">
          <h2 className="h3">CV</h2>
          <CvDownloads className="mt-5" />
        </div>

        <div className="mt-16 max-w-4xl">
          <h2 className="h3">Certificates</h2>
          <Certificates className="mt-5" />
        </div>
      </Container>
    </Section>
  );
}
