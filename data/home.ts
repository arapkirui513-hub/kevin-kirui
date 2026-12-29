import { site } from "@/data/site";

export type FeaturedCardItem = {
  slug: string;
  proof: string;
};

export const home = {
  hero: {
    role: site.author.role,
    headline:
      "Biomedical engineer building healthcare data and backend systems.",
    subline:
      "Trained across three Kenyan referral hospitals in medical engineering technology; now building tested Python, SQL, and HL7 FHIR R4 pipelines for clinical and public health teams.",
    primaryCta: {
      label: "View Case Studies",
      href: "#projects",
    },
    availability: {
      label: "Open to full-time roles",
      detail:
        "in health-tech backend and data engineering (digital health NGOs, HIS vendors, hospital IT, research programmes) and biomedical engineering.",
      href: "/contact",
      cta: "Get in touch",
    },
  },

  featuredWork: {
    eyebrow: "Selected Work",
    title: "Selected Case Studies",
    allLink: {
      href: "/work",
    },
    cards: [
      {
        slug: "kenya-health-dashboard",
        proof: "10,483 facilities · 47 counties · static snapshots · 63 CI tests passing",
      },
      {
        slug: "fhir-telemetry-pipeline",
        proof: "89/89 pytest tests passing · 0 bytes PHI on queues & 422s · simulated",
      },
      {
        slug: "clinical-workflow-signal-audit",
        proof: "500 synthetic ICU events · 36.0-min median · 101/282 (35.8%) met target",
      },
      {
        slug: "ai-image-content-matching",
        proof: "60.0% P@10 (72/120) · 66.7% guarded (30/45) · 89/89 CI tests passing",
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
      label: "Backend & Standards",
      items: ["FastAPI", "Node.js", "HL7 FHIR R4", "Redis", "Zod"],
    },
    {
      label: "Frontend & Delivery",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    },
  ],

  cta: {
    eyebrow: "Contact",
    title: "Building healthcare data pipelines, HIS tooling, or clinical backend systems?",
    description:
      "Open to full-time roles in health-tech backend and data engineering—and hospital biomedical engineering.",
    button: {
      label: "Get in Touch",
      href: "/contact",
    },
  },
} as const;
