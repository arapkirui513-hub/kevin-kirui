import clsx from "clsx";

export type ProjectStatus = "Live" | "Synthetic" | "Prototype" | "Capstone";

type StatusBadgeProps = {
  status: ProjectStatus;
  className?: string;
};

const statusStyles: Record<ProjectStatus, string> = {
  Live: "border-[#CCFBF1] bg-[#F0FDFA] text-[#0F766E]",
  Synthetic: "border-[#FDE68A] bg-[#FEF3C7] text-[#B45309]",
  Prototype: "border-[#FDE68A] bg-[#FEF3C7] text-[#B45309]",
  Capstone: "border-[#E2E8F0] bg-[#F1F5F9] text-[#334155]",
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
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
      )}
      {status}
    </span>
  );
}
