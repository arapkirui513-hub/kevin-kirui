export const home = {
  hero: {
    eyebrow: "Healthcare AI Product Systems Specialist",

    subtitle:
      "Biomedical Engineering graduate (KMTC, 2026). Former Backend AI Engineering intern at FlyRank AI.",

    title:
      "I design systems around workflows, not just software.",

    description:
      "I design workflow-first healthcare AI products that transform fragmented clinical information into structured, actionable systems clinicians can actually use.",

    proof:
      "500 synthetic ICU workflow events modeled, revealing a 36-minute median signal-to-action latency. Only 35.8% of events with a response target met it.",

    credibility:
      "My biomedical engineering training and hospital experience inform how I translate clinical workflow problems into buildable systems.",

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

