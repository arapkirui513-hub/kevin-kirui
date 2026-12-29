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
      meta: "March – April 2025 (17 Mar – 11 Apr 2025)",
      paragraphs: [
        "Assisted with supervised preventive and corrective maintenance and equipment record checks across ICU, theatre, and radiology units. I also watched a patient monitor stay out of service for weeks after a power surge damaged its supply, while parts were procured and safety checks completed.",
        "Per the hospital's signed attachment report, placement duties also covered hospital plant installations (autoclaves, laundry machines, and cold-room systems), electronic equipment servicing, digital and analog circuit diagnostics, motor-control circuits, power supplies, refrigeration, solar installations, and workshop practice.",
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
    "ICU patient monitors, ventilators, infusion and syringe pumps, anaesthesia machines, operating tables and theatre lights, mobile X-ray and C-arm units, autoclaves, laundry machines, and cold-room systems.",

  placementNote:
    "The hospital placements were supervised training, not employment.",

  education: [
    {
      qualification: "Diploma in Medical Engineering Technology (KNQA Level 6)",
      institution: "Kenya Medical Training College (KMTC)",
      years: "Awarded Dec 2026",
    },
    {
      qualification: "Certificate in Medical Engineering Technology",
      institution: "Kenya Medical Training College (KMTC)",
      years: "Awarded Dec 2023",
    },
    {
      qualification: "Kenya Certificate of Secondary Education (KCSE)",
      institution: "Kabianga High School",
      years: "2019",
    },
  ],
} as const;
