import type { ProjectStatus } from "@/components/ui/StatusBadge";
import { site } from "@/data/site";

export type FeaturedCardItem = {
  slug: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  proof: string;
};

export type ProofMetric = {
  value: string;
  label: string;
  href?: string;
  linkText?: string;
};

export const home = {
  hero: {
    role: site.author.role,
    storyPill: {
      label: "From Hospital Wards to Backend Systems",
      cta: "Read Story",
      href: "/about",
    },
    valueProp:
      "Trained across 3 Kenyan referral hospitals, I engineer resilient clinical data pipelines and bounded AI tools that prevent alert fatigue, protect Protected Health Information (PHI), and fix broken operational handoffs.",
    primaryCta: {
      label: "View Case Studies",
      href: "#projects",
    },
    secondaryCta: {
      label: "Get in Touch",
      href: "/contact",
    },
  },

  proofStrip: [
    {
      value: "10,483",
      label: "Kenya health facilities modeled across 47 counties",
      href: "/work/kenya-health-dashboard",
      linkText: "Explore dashboard case study",
    },
    {
      value: "3",
      label: "Kenyan referral hospitals (KMTC clinical placements)",
      href: "/about",
      linkText: "Explore clinical placements",
    },
    {
      value: "65/65",
      label: "dbt data quality tests passing on DuckDB",
      href: "/work/kenya-health-dashboard",
      linkText: "Inspect data pipeline",
    },
  ] satisfies readonly ProofMetric[],

  featuredWork: {
    eyebrow: "Selected Work",
    title: "Selected Case Studies",
    allLink: {
      href: "/work",
    },
    cards: [
      {
        slug: "kenya-health-dashboard",
        title: "Kenya Health Facilities Dashboard",
        status: "Live",
        summary:
          "Population-adjusted county facility access, service coverage, and health-need indicators across Kenya.",
        proof: "10,483 facilities · 47 counties · 65/65 dbt tests passing",
      },
      {
        slug: "fhir-telemetry-pipeline",
        title: "FHIR Clinical Telemetry Ingestion Pipeline",
        status: "Simulated Benchmark",
        summary:
          "Zero-PHI Claim-Check telemetry ingestion API locking raw vitals in WORM storage before HL7 FHIR R4 normalization.",
        proof: "89/89 pytest tests passing · 0 bytes PHI on queues & 422s",
      },
      {
        slug: "clinical-workflow-signal-audit",
        title: "Clinical Workflow Signal Audit",
        status: "Synthetic",
        summary:
          "Deterministic ICU warning signal-to-action latency audit with HAPI-validated HL7 FHIR R4 bundles.",
        proof: "500 synthetic ICU events · 36.0-min median · 101/282 (35.8%) met target",
      },
      {
        slug: "ai-image-content-matching",
        title: "AI Image Understanding & Content Matching Engine",
        status: "Capstone",
        summary:
          "Equipment image retrieval and validation pipeline separating candidate matching from human review.",
        proof: "60% P@10 · 66.67% guarded precision · 89/89 tests passing",
      },
    ] satisfies readonly FeaturedCardItem[],
  },

  aboutPreview: {
    eyebrow: "How I Think",
    title: "Built around clinical handoffs, not isolated software",
    principles: [
      {
        title: "Workflow first",
        detail: "Trace the broken handoff before choosing a model or schema.",
      },
      {
        title: "Structured over scattered",
        detail: "Replace free-text notes and spreadsheets with tested contracts.",
      },
      {
        title: "Human judgment in the loop",
        detail: "Keep clinicians and engineers in control of escalations.",
      },
      {
        title: "Evidence before claims",
        detail: "Separate live demos, synthetic simulations, and prototypes clearly.",
      },
    ],
    cta: {
      label: "Read clinical background",
      href: "/about",
    },
  },

  techGroups: [
    {
      label: "Data & Analytics",
      items: ["Python", "SQL", "dbt", "DuckDB", "PostgreSQL", "Pandas"],
    },
    {
      label: "Backend & AI",
      items: ["FastAPI", "Node.js", "HL7 FHIR R4", "Zod"],
    },
    {
      label: "Frontend & Delivery",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    },
  ],

  cta: {
    eyebrow: "Contact",
    title: "Working on clinical data pipelines or healthcare AI workflows?",
    description:
      "Open to paid roles and collaborations in healthcare analytics, clinical workflow tooling, and backend systems.",
    button: {
      label: "Get in Touch",
      href: "/contact",
    },
  },
} as const;
