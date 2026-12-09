export type ExperienceEntry = {
  organisation: string;
  role: string;
  /** Location and dates, shown under the role. */
  meta: string;
  paragraphs: readonly string[];
  links?: readonly { label: string; href: string; external?: boolean }[];
};

export const experience = {
  intro:
    "I trained in biomedical engineering across three Kenyan referral hospitals, then spent a summer on backend and AI work at FlyRank AI. The hospital work taught me how equipment, people and information move on a ward. The internship and my own projects are where I learned to build software around that.",

  entries: [
    {
      organisation: "FlyRank AI",
      role: "Backend AI Engineering Intern",
      meta: "Remote · July – September 2026",
      paragraphs: [
        "I worked on an image understanding and content-matching system during the internship. My work covered structured vision metadata, semantic embeddings, retrieval evaluation, validation guards and automated tests, built with Node.js, PostgreSQL and Gemini. I also completed a capstone project, an embeddable lead-capture widget platform with tenant isolation, rate limiting and provider fallback.",
      ],
      links: [
        {
          label: "Case study: Image matching engine",
          href: "/work/ai-image-content-matching",
        },
        {
          label: "Case study: Maintenance Triage",
          href: "/work/maintenance-triage",
        },
        {
          label: "Repository",
          href: "https://github.com/arapkirui513-hub/flyrank-capstone-widget-platform",
          external: true,
        },
      ],
    },
    {
      organisation: "Kisii Teaching and Referral Hospital",
      role: "Biomedical Engineering Trainee (clinical placement)",
      meta: "February – April 2025",
      paragraphs: [
        "Preventive and corrective maintenance on clinical equipment under supervision. I checked equipment records and test results for accuracy as part of device maintenance. I also watched a patient monitor stay out of service for weeks after a power surge damaged its supply, while parts were procured and safety checks completed.",
      ],
    },
    {
      organisation: "Kenyatta National Hospital",
      role: "Biomedical Engineering Trainee (clinical placement)",
      meta: "September – November 2022",
      paragraphs: [
        "I did supervised maintenance work in the biomedical engineering department of Kenya's largest national referral hospital.",
      ],
    },
    {
      organisation: "Tenwek Hospital",
      role: "Biomedical Engineering Trainee (clinical placement)",
      meta: "February – April 2022",
      paragraphs: [
        "I took part in commissioning new equipment for a maternity and surgical ward. With the supplier's clinical applications specialist, I helped run short refresher sessions for nurses at shift handover, covering BP cuff selection and SpO2 cable handling and cleaning, and made a one-page visual guide for the ward.",
      ],
    },
  ] satisfies readonly ExperienceEntry[],

  equipment:
    "ICU patient monitors, ventilators, infusion and syringe pumps, anaesthesia machines, operating tables and theatre lights, and mobile X-ray and C-arm units.",

  placementNote:
    "The hospital placements were supervised training, not employment.",

  education: [
    {
      qualification: "Diploma in Biomedical Engineering (Upgrading)",
      institution: "Kenya Medical Training College (KMTC)",
      years: "2023 – 2026",
    },
    {
      qualification: "Certificate in Medical Engineering",
      institution: "Kenya Medical Training College (KMTC)",
      years: "2020 – 2022",
    },
  ],
} as const;
