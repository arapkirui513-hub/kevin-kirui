import type { ProjectStatus } from "@/components/ui/StatusBadge";

// Per-project copy shown on the home page project blocks and the work
// cards. Moved verbatim from CaseStudyCard.tsx.
//   contribution -> "What I built"
//   summary      -> "Result", shown only when measuredResult is true
export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  /** Panel colour behind images that don't fill it (e.g. square diagrams). */
  background?: string;
};

export type ProjectCopy = {
  /** Epistemic evidence tier shown consistently across Home, Work, and detail pages. */
  status: ProjectStatus;
  /** Alt text for the project image (screenshot or featuredImage). */
  imageAlt: string;
  contribution: string;
  summary: string;
  /** Measured outcome shown in the homepage Result row when distinct from summary. */
  result?: string;
  /** Compact scannable outcome pills shown on featured project blocks. */
  highlights?: readonly string[];
  /** True when summary or result reports a measured outcome, not a description. */
  measuredResult?: boolean;
  /** Real product screenshot shown in place of the social-preview card. */
  screenshot?: ProjectImage;
  /** Caption under the case study hero image. Omitted when unset. */
  heroCaption?: string;
  /** Text for the demo link on the case study page. Defaults to "View Live Demo". */
  demoLabel?: string;
  /** Hide the "Live" badge even when the case study has a demo link. */
  hideLiveBadge?: boolean;
  /** Short context line under the case study title. Omitted when unset. */
  headerNote?: string;
};

export const projectCopy: Record<string, ProjectCopy> = {
  "ai-image-content-matching": {
    status: "Capstone",
    imageAlt:
      "AI Image Understanding and Content Matching Engine precision by equipment category chart",
    contribution:
      "Built the image processing, retrieval, validation and evaluation pipeline as a FlyRank capstone project.",
    summary:
      "Across 12 posts and 120 candidates, retrieval reached 60% Precision@10 and accepted suggestions reached 66.67% guarded precision, with 89 of 89 tests passing. Patient-monitor matching remains weak at 28.57%.",
    highlights: [
      "66.67% guarded precision",
      "60% Precision@10",
      "89/89 tests passing",
    ],
    measuredResult: true,
    screenshot: {
      src: "/images/case-studies/image-matching-precision-by-category.png",
      width: 3200,
      height: 1800,
    },
  },
  "clinical-workflow-signal-audit": {
    status: "Simulated Benchmark",
    imageAlt:
      "Synthetic simulation results chart for Clinical Workflow Signal Audit showing 36.0 minute median latency and 101 of 282 events (35.8%) meeting SLA response targets across 500 synthetic ICU events",
    contribution:
      "Scoped, designed, and built the workflow audit and analysis.",
    summary:
      "In a simulation of 500 synthetic ICU workflow events, measured a 36.0-minute median signal-to-action time. Of the 282 events with a response target, 101 met it (35.8%) and 181 breached it.",
    highlights: [
      "36.0 min median latency",
      "35.8% met response target",
      "500 synthetic ICU events",
    ],
    measuredResult: true,
    screenshot: {
      src: "/images/case-studies/signal-audit-synthetic-results.svg",
      width: 1200,
      height: 630,
      background: "#090D16",
    },
    heroCaption:
      "Regenerated from 500 synthetic ICU workflow events in output/metrics.json (36.0 min median latency; 101 of 282 targeted events met SLA). Synthetic benchmark only — not real hospital data.",
    demoLabel: "Earlier prototype (Lovable)",
    hideLiveBadge: true,
  },
  "fhir-telemetry-pipeline": {
    status: "Simulated Benchmark",
    imageAlt:
      "FHIR Clinical Telemetry Ingestion Pipeline Claim-Check architecture diagram",
    contribution:
      "Designed and built the asynchronous Claim-Check ingestion API, WORM SHA-256 storage layer, PostgreSQL repositories, Alembic migrations, Redis worker pool, HL7 FHIR R4 mapper, and DLQ replay tooling.",
    summary:
      "Zero-PHI healthcare telemetry pipeline that locks raw device readings in write-once storage with streaming SHA-256 verification before atomic PostgreSQL ingestion and HL7 FHIR R4 normalization, keeping PHI out of brokers, logs, 422 errors, and retry queues.",
    result:
      "92/92 automated pytest tests pass across 9 suites plus a live Docker Compose CI smoke test (PostgreSQL 16, Redis 7, RustFS S3) verifying WORM SHA-256 ingestion, atomic CAS transitions, HL7 FHIR R4 LOINC/UCUM output, zero-PHI boundaries, and the interactive /demo synthetic sandbox (synthetic data only; not clinically deployed).",
    highlights: [
      "92/92 pytest + Docker CI",
      "Interactive /demo sandbox",
      "Zero PHI in queues & 422s",
    ],
    measuredResult: true,
    screenshot: {
      src: "/images/fhir-telemetry-pipeline.svg",
      width: 1200,
      height: 630,
      background: "#0B1F3A",
    },
    heroCaption:
      "Claim-Check ingestion architecture. Raw telemetry stays in WORM object storage; only metadata envelopes travel through Redis.",
  },
  "kenya-health-dashboard": {
    status: "Live",
    imageAlt: "Kenya Health Facilities Dashboard Health Need Index",
    contribution:
      "Designed and built the county-level planning and analytics tool.",
    summary:
      "Built a county-level planning tool on 10,483 health facility records from Kenya's public facility data, surfacing service and ownership gaps by region.",
    result:
      "Mobile PageSpeed rose from 56 to 95 and the dashboard JS bundle fell from ~435 kB to 48 kB (Lighthouse 100 for Accessibility, Best Practices, and SEO) across 10,483 public facility records in 47 counties.",
    highlights: [
      "10,483 facilities · 47 counties",
      "Mobile PageSpeed 56 → 95",
      "48 kB JS bundle",
    ],
    measuredResult: true,
    screenshot: {
      src: "/images/case-studies/kenya-health-need-index-featured.png",
      width: 1356,
      height: 874,
    },
  },
  "maintenance-reporting-pipeline": {
    status: "Prototype",
    imageAlt: "Biomedical Maintenance Reporting Pipeline PDF report preview",
    contribution:
      "Built the PDF report pipeline and the background job system that runs it.",
    summary:
      "Turns 200 synthetic maintenance records into an A4 PDF report, then runs the pipeline as Inngest background jobs with 202 Accepted, retries, idempotency and a concurrency limit of 2.",
    highlights: [
      "200 synthetic records → A4 PDF",
      "202 Accepted async jobs",
      "Concurrency limit of 2",
    ],
    screenshot: {
      src: "/images/case-studies/maintenance-report-preview.png",
      width: 1734,
      height: 883,
    },
  },
  "maintenance-triage": {
    status: "Prototype",
    imageAlt:
      "Biomedical Maintenance Triage workflow from maintenance report to operational team",
    contribution:
      "Designed and built the maintenance classification and routing pipeline as a FlyRank internship assignment.",
    summary:
      "Classifies biomedical equipment maintenance reports into structured routing decisions, assigning equipment type, issue, urgency, and responsible team.",
    result:
      "8 of 8 evaluation cases matched on every checked field, and 15 of 15 reliability regression tests pass (prototype on selected scenarios).",
    highlights: [
      "8/8 eval cases matched",
      "15/15 reliability tests",
      "Closed Zod routing schema",
    ],
    measuredResult: true,
    headerNote: "Built during the FlyRank AI internship.",
  },
  "remote-healthai-role-matcher": {
    status: "Prototype",
    imageAlt: "Remote HealthAI Role Matcher workflow diagram",
    contribution:
      "Designed and built the multi-source scraping, scoring, and ranking pipeline.",
    summary:
      "Aggregates live roles from 6 job sources, scores and ranks them, and surfaces a fixed top-30 priority list.",
    highlights: [
      "6 public job sources",
      "Fixed top-30 shortlist",
      "CSV + Google Sheets export",
    ],
    screenshot: {
      src: "/images/case-studies/remote-role-matcher-workflow.png",
      width: 1080,
      height: 1080,
      background: "#f8fafb",
    },
  },
};

/**
 * The image to show for a project: its screenshot when one is mapped above,
 * otherwise the frontmatter featuredImage (social-preview size).
 * Social-preview/OG metadata keeps using featuredImage/ogImage directly.
 */
export function projectImage(
  slug: string,
  featuredImage: string
): ProjectImage {
  return (
    projectCopy[slug]?.screenshot ?? {
      src: featuredImage,
      width: 1200,
      height: 630,
    }
  );
}
