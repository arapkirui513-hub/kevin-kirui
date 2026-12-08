// Smaller projects listed under "Other work" on /work. No case study
// page; each links straight to its repository.
export type OtherWork = {
  title: string;
  description: string;
  stack: readonly string[];
  repository: string;
};

export const otherWork: readonly OtherWork[] = [
  {
    title: "FlyRank AI Decision Flow",
    description:
      "A visual workflow editor where AI decision nodes return a structured YES or NO and the matching branch runs next, executed through Inngest.",
    stack: ["Next.js", "React Flow", "Inngest", "Groq"],
    repository: "https://github.com/arapkirui513-hub/flyrank-ai-decision-flow",
  },
];
