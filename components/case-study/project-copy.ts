// Per-project copy shown on the home page project blocks and the work
// cards. Moved verbatim from CaseStudyCard.tsx.
//   contribution -> "What I built"
//   summary      -> "Result", shown only when measuredResult is true
export type ProjectCopy = {
  contribution: string;
  summary: string;
  /** True when summary reports a measured outcome, not a description. */
  measuredResult?: boolean;
};

export const projectCopy: Record<string, ProjectCopy> = {
  "clinical-workflow-signal-audit": {
    contribution:
      "Scoped, designed, and built the workflow audit and analysis.",
    summary:
      "Modeled signal-to-action latency across 500 synthetic ICU workflow events. Found a 36-minute median response time and 63.8% SLA compliance, with a full audit trail from signal to action.",
    measuredResult: true,
  },
  "kenya-health-dashboard": {
    contribution:
      "Designed and built the county-level planning and analytics tool.",
    summary:
      "Built a county-level planning tool on 10,483 health facility records from Kenya's public facility data, surfacing service and ownership gaps by region.",
  },
  "maintenance-triage": {
    contribution:
      "Designed and built the maintenance classification and routing pipeline as a FlyRank internship assignment.",
    summary:
      "Classifies biomedical equipment maintenance reports into structured routing decisions, assigning equipment type, issue, urgency, and responsible team.",
  },
  "remote-healthai-role-matcher": {
    contribution:
      "Designed and built the multi-source scraping, scoring, and ranking pipeline.",
    summary:
      "Aggregates live roles from 6 job sources, scores and ranks them, and surfaces a fixed top-30 priority list.",
  },
};
