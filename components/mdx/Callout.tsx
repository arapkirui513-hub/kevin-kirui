import type { ReactNode } from "react";

type CalloutVariant =
  | "info"
  | "success"
  | "warning"
  | "decision";

type CalloutProps = {
  title: string;
  children: ReactNode;
  variant?: CalloutVariant;
};

// Pastel tints for info/decision; success and warning keep a soft green and
// amber so they still read as their meaning.
const variantStyles: Record<CalloutVariant, string> = {
  info: "border-lilac bg-lilac/25",

  success: "border-emerald-300 bg-emerald-50/80",

  warning: "border-amber-300 bg-amber-50/80",

  decision: "border-sky bg-sky/30",
};

export function Callout({
  title,
  children,
  variant = "info",
}: CalloutProps) {
  return (
    <aside
      className={`my-8 rounded-card border-l-4 p-6 ${variantStyles[variant]}`}
    >
      <h4 className="font-display text-lg font-semibold text-ink">
        {title}
      </h4>

      <div className="mt-3 text-ink">
        {children}
      </div>
    </aside>
  );
}
