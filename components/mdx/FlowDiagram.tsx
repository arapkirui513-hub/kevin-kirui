import clsx from "clsx";
import { z } from "zod";

const flowStepSchema = z.object({
  label: z.string().trim().min(1),
  note: z.string().trim().min(1).optional(),
});

export const flowDiagramPropsSchema = z.object({
  title: z.string().trim().min(1),
  steps: z.array(flowStepSchema).min(1),
  direction: z.enum(["horizontal", "vertical"]).default("horizontal"),
});

export type FlowStep = z.infer<typeof flowStepSchema>;

export type FlowDiagramProps = z.input<typeof flowDiagramPropsSchema>;

function parseProps(props: unknown) {
  const result = flowDiagramPropsSchema.safeParse(props);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "props"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid <FlowDiagram> props: ${details}`);
  }

  return result.data;
}

function Arrow({ horizontal }: { horizontal: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      focusable="false"
      className={clsx(
        "shrink-0 self-center text-mauve",
        // Points down when stacked; right when laid out in a row.
        horizontal ? "rotate-90 @2xl:rotate-0" : "rotate-90",
      )}
    >
      <path
        d="M4 12h15M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Boxes joined by arrows, built from props as plain HTML and CSS.
 *
 * "horizontal" lays the steps out in a row once the content column is
 * wide enough (a container query, so it follows the article width, not the
 * window) and stacks them on narrow screens. "vertical" always stacks.
 *
 * Screen readers get the title from role="img" + aria-label, then the steps
 * from a visually hidden ordered list next to it.
 */
export function FlowDiagram(props: FlowDiagramProps) {
  const { title, steps, direction } = parseProps(props);
  const horizontal = direction === "horizontal";

  return (
    <figure className="my-10 @container">
      <div
        role="img"
        aria-label={title}
        className="rounded-card border border-lavender/70 bg-lilac/15 p-4 sm:p-6"
      >
        <p
          aria-hidden="true"
          className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle"
        >
          {title}
        </p>

        <div
          className={clsx(
            "flex flex-col items-stretch gap-2",
            horizontal && "@2xl:flex-row",
          )}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              className={clsx(
                "flex flex-col items-stretch gap-2",
                horizontal && "@2xl:min-w-0 @2xl:flex-1 @2xl:flex-row",
              )}
            >
              {index > 0 ? <Arrow horizontal={horizontal} /> : null}

              <div
                className={clsx(
                  "min-w-0 rounded-md border border-sky bg-card-strong px-4 py-3",
                  horizontal && "@2xl:flex-1",
                )}
              >
                <span className="block font-mono text-xs text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block font-semibold leading-snug text-ink [overflow-wrap:anywhere]">
                  {step.label}
                </span>
                {step.note ? (
                  <span className="mt-1 block text-sm leading-normal text-ink-muted [overflow-wrap:anywhere]">
                    {step.note}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ol className="sr-only" aria-label={`${title}: steps`}>
        {steps.map((step, index) => (
          <li key={index}>
            {step.note ? `${step.label}: ${step.note}` : step.label}
          </li>
        ))}
      </ol>
    </figure>
  );
}
