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
  /** Alt text for the project image (screenshot or featuredImage). */
  imageAlt: string;
  contribution: string;
  summary: string;
  /** True when summary reports a measured outcome, not a description. */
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
    imageAlt:
      "AI Image Understanding and Content Matching Engine precision by equipment category chart",
    contribution:
      "Built the image processing, retrieval, validation and evaluation pipeline as a FlyRank capstone project.",
    summary:
      "Across 12 posts and 120 candidates, retrieval reached 60% Precision@10 and accepted suggestions reached 66.67% guarded precision, with 89 of 89 tests passing. Patient-monitor matching remains weak at 28.57%.",
    measuredResult: true,
    screenshot: {
      src: "/images/case-studies/image-matching-precision-by-category.png",
      width: 3200,
      height: 1800,
    },
  },
  "clinical-workflow-signal-audit": {
    imageAlt: "Signal Audit ICU dashboard prototype showing the operations overview",
    contribution:
      "Scoped, designed, and built the workflow audit and analysis.",
    summary:
      "In a simulation of 500 synthetic ICU workflow events, measured a 36.0-minute median signal-to-action time. Of the 282 events with a response target, 101 met it (35.8%) and 181 breached it.",
    measuredResult: true,
    screenshot: {
      src: "/images/case-studies/signal-audit-dashboard-overview.png",
      width: 1407,
      height: 811,
      background: "#0b1015",
    },
    heroCaption:
      "Prototype screen with illustrative values. These figures are not results from the simulation.",
    demoLabel: "Earlier prototype (Lovable)",
    hideLiveBadge: true,
  },
  "kenya-health-dashboard": {
    imageAlt: "Kenya Health Facilities Dashboard Health Need Index",
    contribution:
      "Designed and built the county-level planning and analytics tool.",
    summary:
      "Built a county-level planning tool on 10,483 health facility records from Kenya's public facility data, surfacing service and ownership gaps by region.",
    screenshot: {
      src: "/images/case-studies/kenya-health-need-index-cropped.png",
      width: 1896,
      height: 874,
    },
  },
  "maintenance-reporting-pipeline": {
    imageAlt: "Biomedical Maintenance Reporting Pipeline PDF report preview",
    contribution:
      "Built the PDF report pipeline and the background job system that runs it.",
    summary:
      "Turns 200 synthetic maintenance records into an A4 PDF report, then runs the pipeline as Inngest background jobs with 202 Accepted, retries, idempotency and a concurrency limit of 2.",
    screenshot: {
      src: "/images/case-studies/maintenance-report-preview.png",
      width: 1734,
      height: 883,
    },
  },
  "maintenance-triage": {
    imageAlt:
      "Biomedical Maintenance Triage workflow from maintenance report to operational team",
    contribution:
      "Designed and built the maintenance classification and routing pipeline as a FlyRank internship assignment.",
    summary:
      "Classifies biomedical equipment maintenance reports into structured routing decisions, assigning equipment type, issue, urgency, and responsible team.",
    headerNote: "Built during the FlyRank AI internship.",
  },
  "remote-healthai-role-matcher": {
    imageAlt: "Remote HealthAI Role Matcher workflow diagram",
    contribution:
      "Designed and built the multi-source scraping, scoring, and ranking pipeline.",
    summary:
      "Aggregates live roles from 6 job sources, scores and ranks them, and surfaces a fixed top-30 priority list.",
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
