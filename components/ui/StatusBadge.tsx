import clsx from "clsx";

export type ProjectStatus =
  | "Live"
  | "Synthetic"
  | "Simulated Benchmark"
  | "Prototype"
  | "Capstone";

type StatusBadgeProps = {
  status: ProjectStatus;
  className?: string;
};

const statusStyles: Record<ProjectStatus, string> = {
  Live: "border-[#CCFBF1] bg-[#F0FDFA] text-[#0F766E] dark:border-teal-800/60 dark:bg-teal-950/40 dark:text-teal-300",
  Synthetic: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-300",
  "Simulated Benchmark": "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-300",
  Prototype: "border-[#FDE68A] bg-[#FEF3C7] text-[#B45309] dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300",
  Capstone: "border-[#E2E8F0] bg-[#F1F5F9] text-[#334155] dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300",
};

const statusLabels: Record<ProjectStatus, string> = {
  Live: "Live",
  Synthetic: "Simulated Benchmark",
  "Simulated Benchmark": "Simulated Benchmark",
  Prototype: "Prototype",
  Capstone: "Capstone",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        statusStyles[status],
        className,
      )}
    >
      {status === "Live" && (
        <span
          aria-hidden="true"
          className="relative flex h-2 w-2 items-center justify-center"
        >
          <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-[#0F766E] dark:bg-teal-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0F766E] dark:bg-teal-400" />
        </span>
      )}
      {statusLabels[status]}
    </span>
  );
}
