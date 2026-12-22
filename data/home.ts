export const home = {
  hero: {
    eyebrow: "Healthcare AI Product Systems Specialist",

    subtitle:
      "Biomedical Engineering graduate (KMTC, 2026). Former Backend AI Engineering intern at FlyRank AI.",

    title:
      "I build software for problems I saw in hospitals: equipment that takes too long to fix, and warnings that take too long to reach someone.",

    description:
      "I design workflow-first healthcare AI products that transform fragmented clinical information into structured, actionable systems clinicians can actually use.",

    proof:
      "In a simulation of 500 ICU events, using made-up data rather than a real hospital, a warning typically took 36 minutes to lead to action. Just over a third met their target time.",

    credibility:
      "I trained as a biomedical engineer at three Kenyan referral hospitals.",

    primaryCta: {
      label: "View My Work",
      href: "/work",
    },

    secondaryCta: {
      label: "Get in Touch",
      href: "/contact",
    },
  },

  featuredWork: {
    eyebrow: "Featured Work",

    title: "Selected Case Studies",

    description:
      "A selection of projects exploring healthcare workflows, AI-assisted systems, and product design.",
  },

  aboutPreview: {
    eyebrow: "How I Think",

    title: "I design systems around workflows, not just software.",

    description:
      "Clinical problems are rarely caused by a lack of information. They're caused by information arriving at the wrong person, in the wrong form, at the wrong time. I build healthcare and AI systems that close that gap so the right information reaches the right person before delays become patient problems.",

    principles: [
      "Workflow-first design",
      "Clinician-centered decision support",
      "Structured data over fragmented information",
      "AI that supports, not replaces, human judgment",
    ],

    direction:
      "Long term, I am building toward Clinical Systems Architect work, designing predictive maintenance pipelines and reliable clinical infrastructure for hospitals and health-tech teams.",

    cta: {
      label: "Learn More About Me",
      href: "/about",
    },
  },

  cta: {
    eyebrow: "Let's Talk",

    title: "Interested in building thoughtful healthcare AI products?",

    description:
      "Whether you're improving clinical workflows, designing AI-assisted systems, or exploring new product ideas, I'd be happy to start a conversation.",

    button: {
      label: "Get in Touch",
      href: "/contact",
    },
  },
} as const;

