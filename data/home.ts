import type { ProjectStatus } from "@/components/ui/StatusBadge";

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
    role: "Healthcare Workflow and AI Systems Designer",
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
    clinicalCta: {
      label: "My Clinical Journey",
      href: "/about",
    },
  },

  proofStrip: [
    {
      value: "10,483",
      label: "Kenya health facilities modeled across 47 counties",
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
    },
  ] satisfies readonly ProofMetric[],

  featuredWork: {
    eyebrow: "Selected Work",
    title: "Selected Case Studies",
    allLink: {
      label: "View all 6 projects",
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
        slug: "clinical-workflow-signal-audit",
        title: "Clinical Workflow Signal Audit",
        status: "Synthetic",
        summary:
          "Deterministic ICU warning signal-to-action latency audit with HAPI-validated HL7 FHIR R4 bundles.",
        proof: "500 synthetic ICU events · 36.0-min median · 101/282 (35.8%) met target",
      },
      {
        slug: "maintenance-triage",
        title: "Biomedical Maintenance Triage",
        status: "Prototype",
        summary:
          "Structured triage pipeline routing free-text hospital equipment fault reports to responsible teams.",
        proof: "Bounded LLM routing · FlyRank assignment · not deployed",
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
