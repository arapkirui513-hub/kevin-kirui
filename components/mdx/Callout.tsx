import type { ReactNode } from "react";

type CalloutVariant =
  | "info"
  | "success"
  | "warning"
  | "decision";

type CalloutProps = {
  title?: string;
  children: ReactNode;
  variant?: CalloutVariant;
};

// Every variant looks the same; the label above the content says what kind
// of callout it is, so meaning never depends on colour.
export const calloutLabels: Record<CalloutVariant, string> = {
  info: "Note",
  success: "Result",
  warning: "Limitation",
  decision: "Design decision",
};

export function Callout({
  title,
  children,
  variant = "info",
}: CalloutProps) {
  return (
    <aside className="my-8 rounded-panel border border-line bg-card p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
        {calloutLabels[variant]}
      </p>

      {title ? (
        <h4 className="mt-2 font-display text-lg font-semibold text-ink">
          {title}
        </h4>
      ) : null}

      <div className="mt-3 text-ink">
        {children}
      </div>
    </aside>
  );
}
