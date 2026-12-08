import { z } from "zod";

const text = z.string().trim().min(1);

export const caseSummaryPropsSchema = z.object({
  problem: text.optional(),
  built: text,
  result: text,
  limits: text.optional(),
});

export type CaseSummaryProps = z.input<typeof caseSummaryPropsSchema>;

function parseProps(props: unknown) {
  const result = caseSummaryPropsSchema.safeParse(props);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "props"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid <CaseSummary> props: ${details}`);
  }

  return result.data;
}

/**
 * Short summary at the top of a case study: What I built and Result, plus
 * Problem and Limits when the case study states them. Text values come from the
 * MDX file as plain string attributes.
 *
 * A value that starts with "TODO" is shown in muted italics so a missing
 * fact stays visible until it is filled in.
 */
export function CaseSummary(props: CaseSummaryProps) {
  const { problem, built, result, limits } = parseProps(props);

  const rows = [
    ...(problem ? [{ term: "Problem", value: problem }] : []),
    { term: "What I built", value: built },
    { term: "Result", value: result },
    ...(limits ? [{ term: "Limits", value: limits }] : []),
  ];

  return (
    <section
      aria-label="60-second summary"
      className="not-prose mb-12 rounded-card border border-lavender/70 bg-lilac/15 p-6 sm:p-8"
    >
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
        60-second summary
      </p>

      <dl className="mt-5 grid gap-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-6">
        {rows.map((row) => (
          <div key={row.term} className="contents">
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand sm:pt-1">
              {row.term}
            </dt>
            <dd className="-mt-3 text-[0.9375rem] leading-relaxed text-ink sm:mt-0">
              {row.value.startsWith("TODO") ? (
                <span className="italic text-ink-subtle">{row.value}</span>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
