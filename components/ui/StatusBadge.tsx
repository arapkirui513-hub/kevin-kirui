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
  Live: "border-tint-border bg-tint text-brand",
  Synthetic: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-300",
  "Simulated Benchmark": "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-300",
  Prototype: "border-[var(--palette-amber-border)] bg-[var(--palette-amber-tint)] text-[var(--palette-amber)]",
  Capstone: "border-line bg-card-strong text-[var(--palette-capstone)]",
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
          <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-brand opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
        </span>
      )}
      {statusLabels[status]}
    </span>
  );
}
