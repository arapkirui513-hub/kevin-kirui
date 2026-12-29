import Image from "next/image";
import Link from "next/link";

import { site } from "@/data/site";

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CvDownloads } from "@/components/cv/CvDownloads";
import { Certificates } from "@/components/certificates/Certificates";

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

export function AboutContent() {
  return (
    <Section spacing="spacious">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row-reverse sm:items-start sm:justify-between">
          <Image
            src={site.author.headshot}
            alt={site.author.name}
            width={176}
            height={176}
            preload
            className="h-32 w-32 shrink-0 rounded-full border-2 border-tint-border object-cover ring-4 ring-tint sm:h-40 sm:w-40 lg:h-44 lg:w-44"
          />

          <SectionHeading
            as="h1"
            eyebrow="About"
            title={site.author.role}
            description="I trace where hospital work slows down, from vague equipment fault reports to clinical warnings that wait too long, and turn those gaps into structured software."
            divider="heartbeat"
          />
        </div>

        <div className="mt-12 max-w-3xl space-y-6 body">
          <p>
            My foundation is biomedical engineering. I hold a Diploma in Medical Engineering Technology (KNQA Level 6, awarded December 2026) and a Certificate in Medical Engineering Technology (awarded December 2023) from Kenya Medical Training College (KMTC), with supervised placements at Kisii Teaching and Referral Hospital, Kenyatta National Hospital, and Tenwek Hospital. Working hands-on with patient monitors, ventilators, infusion pumps, mobile X-ray units, and hospital plant equipment taught me to look past the device itself and find the exact handoff where a hospital process breaks down.
          </p>

          <p>
            To build reliable software around those workflows, I focus on healthcare data and backend engineering—most recently as a Backend AI Engineering Intern at FlyRank AI—building APIs, SQL/dbt data pipelines, HL7 FHIR R4 interoperability tools, and bounded AI workflows in Python, FastAPI, Node.js, and PostgreSQL.
          </p>

          <p>
            My projects put that combination to work. The{" "}
            <Link
              href="/work/kenya-health-dashboard"
              className="underline underline-offset-4 transition-colors hover:text-brand"
            >
              Kenya Health Facilities Dashboard
            </Link>{" "}
            models 10,483 public facilities across all 47 counties, serving the live app from static snapshots while keeping its FastAPI backend deployed as a public REST API. The{" "}
            <Link
              href="/work/fhir-telemetry-pipeline"
              className="underline underline-offset-4 transition-colors hover:text-brand"
            >
              FHIR Clinical Telemetry Ingestion Pipeline
            </Link>{" "}
            implements a zero-PHI Claim-Check architecture mapping synthetic vitals to HL7 FHIR R4 with SHA-256 verification. And the{" "}
            <Link
              href="/work/clinical-workflow-signal-audit"
              className="underline underline-offset-4 transition-colors hover:text-brand"
            >
              Clinical Workflow Signal Audit
            </Link>{" "}
            and{" "}
            <Link
              href="/work/maintenance-triage"
              className="underline underline-offset-4 transition-colors hover:text-brand"
            >
              Maintenance Triage
            </Link>{" "}
            prototype explore escalation latency and structured fault routing on synthetic data. I also broke down equipment maintenance handoffs in{" "}
            <Link
              href="/blog/keeping-hospital-equipment-in-service"
              className="underline underline-offset-4 transition-colors hover:text-brand"
            >
              When a Medical Device Breaks, Where Does the Workflow Break?
            </Link>
            .
          </p>
        </div>

        <section
          aria-labelledby="where-im-heading"
          className="mt-16 rounded-panel border border-line bg-card p-7 md:p-9"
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
            Right now, I focus on health-tech backend and data roles across digital health NGOs, health information system vendors, hospital IT teams, and research programmes—alongside biomedical engineering work—building toward production systems in three areas:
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

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button href="/contact">Let&apos;s Talk</Button>
            <p className="text-sm leading-relaxed text-ink-muted sm:max-w-md">
              Based in Nairobi (EAT / UTC+3), giving seamless overlap with UK/Europe afternoons and US East Coast mornings. Experienced working asynchronously with remote teams.
            </p>
          </div>
        </section>

        <aside className="mt-10 rounded-card border border-line bg-card p-6 md:p-7">
          <h2 className="text-base font-semibold text-ink">
            For hospital biomedical engineering teams
          </h2>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-ink-muted">
            During my supervised placements at Kisii Teaching and Referral Hospital, Kenyatta National Hospital, and Tenwek Hospital, I supported preventive maintenance, fault-finding, hospital plant installations (autoclaves, laundry, cold-room systems), electronic/power-supply/motor-control diagnostics, and maintenance record checks across ICU, theatre, and radiology. At Tenwek Hospital, I also co-organised nurse refresher sessions on blood pressure (BP) cuff selection and oxygen sensor (SpO2) cable handling and cleaning, along with a visual bedside guide. My{" "}
            <a
              href="/cv/Kevin-Kirui-Biomedical-Engineering-CV.pdf"
              className="font-medium text-ink underline underline-offset-4 hover:text-brand"
            >
              biomedical engineering CV (PDF)
            </a>{" "}
            has the full placement and equipment breakdown.
          </p>
        </aside>

        <div className="mt-16">
          <h2 className="h3">CV</h2>
          <CvDownloads className="mt-5" />
        </div>

        <div className="mt-16">
          <h2 className="h3">Certificates</h2>
          <Certificates className="mt-5" />
        </div>
      </Container>
    </Section>
  );
}
