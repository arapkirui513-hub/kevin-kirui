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
            description="I find where hospital work slows down, such as a fault report missing details or a warning that waits too long, and turn it into software a team can build."
            divider="heartbeat"
          />
        </div>

        <div className="mt-12 max-w-3xl space-y-6 body">
          <p>
            I look at how information moves between people in a hospital: who reports a problem, who receives it and what they need to act. Then I write that down clearly enough for software engineers to build from it.
          </p>

          <p>
            My foundation is biomedical engineering. I trained at Kenya Medical Training College (KMTC), with supervised placements at Tenwek Hospital, Kenyatta National Hospital and Kisii Teaching and Referral Hospital, where I carried out preventive maintenance, fault-finding and maintenance record checks on equipment from patient monitors and ventilators to mobile X-ray units. That work taught me to look for the exact step where a process breaks down.
          </p>

          <p>
            My clearest example is the{" "}
            <Link
              href="/work/clinical-workflow-signal-audit"
              className="underline underline-offset-4"
            >
              Clinical Workflow Signal Audit
            </Link>
            . It measures how long an ICU warning takes to reach someone who can act on it, sorts warnings by how quickly they need a response, and shows where they get stuck. It runs on simulated data, not a real hospital. The{" "}
            <Link
              href="/work/kenya-health-dashboard"
              className="underline underline-offset-4"
            >
              Kenya Health Facilities Dashboard
            </Link>{" "}
            does the same at county level. It brings together public records for 10,483 health facilities across all 47 counties, so gaps between counties show up, such as the difference in facility density between Mandera and Nyeri. Other software can look up the same data through its public API.
          </p>

          <p>
            Hospital operations have the same problem. When a medical device breaks, much of the delay sits in the handoffs around it: how the fault is reported, what the technician knows before starting, and whether the ward hears that the device is back in service.{" "}
            <Link href="/work/maintenance-triage" className="underline underline-offset-4">
              Maintenance Triage
            </Link>{" "}
            is a prototype that turns a free-text fault report into the details a technician needs before starting. It has not been used in a hospital. I wrote about this workflow in{" "}
            <Link href="/blog/keeping-hospital-equipment-in-service" className="underline underline-offset-4">
              When a Medical Device Breaks, Where Does the Workflow Break?
            </Link>
            .
          </p>

          <p>
            I want to work with health-tech startups, and with hospitals in Kenya that want their equipment and information to flow better. I can work between the clinical team and the engineers, and hand the engineers something they can build.
          </p>

          <p>
            If you run a hospital biomedical engineering team: I hold a Diploma in Biomedical Engineering (Upgrading) from Kenya Medical Training College (KMTC). On the supervised placements above, I carried out preventive maintenance, fault finding and maintenance record checks. At Tenwek I also helped organise refresher sessions for nurses on BP cuff selection and SpO2 cable handling and cleaning, and prepared a visual guide for them. My{" "}
            <a
              href="/cv/Kevin-Kirui-Biomedical-Engineering-CV.pdf"
              className="underline underline-offset-4"
            >
              biomedical engineering CV (PDF)
            </a>{" "}
            has the full placement and equipment breakdown.
          </p>

          <div className="pt-4">
            <Button href="/contact">
              Let&apos;s Talk
            </Button>
          </div>
        </div>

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

