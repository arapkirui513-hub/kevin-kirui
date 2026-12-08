import clsx from "clsx";

type LiveBadgeProps = {
  className?: string;
};

/** Marks a project that has a live demo URL in its frontmatter. */
export function LiveBadge({ className }: LiveBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800",
        className,
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      Live
    </span>
  );
}
