import clsx from "clsx";

type LiveBadgeProps = {
  className?: string;
};

/** Marks a project that has a live demo URL in its frontmatter. */
export function LiveBadge({ className }: LiveBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border border-tint-border bg-tint px-2.5 py-0.5 text-xs font-semibold text-brand",
        className,
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
      Live
    </span>
  );
}
