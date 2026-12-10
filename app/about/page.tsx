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
  "About Kevin Kirui, a Healthcare AI Product Systems Specialist working across clinical workflows, healthcare operations, and AI systems.";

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
            description="I translate breakdowns in clinical workflows into specs engineering teams can build from."
            divider="heartbeat"
          />
        </div>

        <div className="mt-12 max-w-3xl space-y-6 body">
          <p>
            That means mapping how information actually moves through a clinical or operational process, finding where it stalls or gets lost, and turning that into a model a backend team can implement directly.
          </p>

          <p>
            The Clinical Workflow Signal Audit is the clearest example. It measures how long an ICU warning takes to reach someone who can act on it, sorts warnings by how quickly they need a response, and shows where they get stuck. It runs on simulated data, not a real hospital. The Kenya Health Facilities Dashboard does the same at county level. It brings together public records for 10,483 health facilities across all 47 counties, so gaps between counties show up, such as the difference in facility density between Mandera and Nyeri. Other software can look up the same data through its public API.
          </p>

          <p>
            Hospital operations have the same problem. When a medical device breaks, much of the delay sits in the handoffs around it: how the fault is reported, what the technician knows before starting, and whether the ward hears that the device is back in service.{" "}
            <Link href="/work/maintenance-triage" className="underline underline-offset-4">
              Maintenance Triage
            </Link>{" "}
            is a prototype that adds structure at the reporting stage; it has not been used in a hospital. I wrote about this workflow in{" "}
            <Link href="/blog/keeping-hospital-equipment-in-service" className="underline underline-offset-4">
              When a Medical Device Breaks, Where Does the Workflow Break?
            </Link>
          </p>

          <p>
            My foundation is biomedical engineering. I trained at Kenya Medical Training College (KMTC), with supervised placements at Tenwek Hospital, Kenyatta National Hospital and Kisii Teaching and Referral Hospital, where I carried out preventive maintenance, fault-finding and maintenance record checks on equipment from patient monitors and ventilators to mobile X-ray units. That work is where I learned to read clinical workflows the way an engineer reads a system: as a set of states, transitions, and failure points, not as a general process to describe in the abstract.
          </p>

          <p>
            I want to work with founders and Heads of Product at early-stage health-tech companies who need someone who can sit between clinical reality and software architecture, and hand back something the engineering team can actually build.
          </p>

          <p>
            If you run a hospital biomedical engineering team: I hold a Diploma in Biomedical Engineering (Upgrading) from Kenya Medical Training College (KMTC). On the supervised placements above, I carried out preventive maintenance, fault finding and maintenance record checks. At Tenwek I also helped organise refresher sessions for nurses on BP cuff selection and SpO2 cable handling and cleaning, and prepared a visual guide for them. My{" "}
            <a
              href="/cv/Kevin-Kirui-Biomedical-Engineering-CV.pdf"
              className="underline underline-offset-4"
            >
              biomedical engineering CV (PDF)
            </a>{" "}
            has the details, and I wrote about equipment fault workflows in{" "}
            <Link href="/blog/keeping-hospital-equipment-in-service" className="underline underline-offset-4">
              When a Medical Device Breaks, Where Does the Workflow Break?
            </Link>
          </p>

          <div className="pt-4">
            <Button href="/contact">
              Let&apos;s Talk
            </Button>
          </div>
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="h3">CV</h2>
          <CvDownloads className="mt-5" />
        </div>

        <div className="mt-16 max-w-3xl">
          <h2 className="h3">Certificates</h2>
          <Certificates className="mt-5" />
        </div>
      </Container>
    </Section>
  );
}

