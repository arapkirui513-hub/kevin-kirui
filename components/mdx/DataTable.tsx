import { z } from "zod";

const cell = z.union([z.string(), z.number()]);

export const dataTablePropsSchema = z
  .object({
    caption: z.string().trim().min(1),
    columns: z.array(z.string().trim().min(1)).min(1),
    rows: z.array(z.array(cell)).min(1),
    /** Columns (by index) to right-align, for numbers. */
    numeric: z.array(z.number().int().nonnegative()).default([]),
  })
  .superRefine((props, ctx) => {
    props.rows.forEach((row, index) => {
      if (row.length !== props.columns.length) {
        ctx.addIssue({
          code: "custom",
          path: ["rows", index],
          message: `has ${row.length} cells, expected ${props.columns.length}`,
        });
      }
    });
  });

export type DataTableProps = z.input<typeof dataTablePropsSchema>;

function parseProps(props: unknown) {
  const result = dataTablePropsSchema.safeParse(props);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "props"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid <DataTable> props: ${details}`);
  }

  return result.data;
}

/**
 * A table built from plain-data props. MDX here has no GFM table syntax,
 * so tables in case studies use this component. Styling comes from the
 * table rules in styles/mdx.css; wide tables scroll inside their own box
 * on narrow screens instead of widening the page.
 */
export function DataTable(props: DataTableProps) {
  const { caption, columns, rows, numeric } = parseProps(props);
  const align = (index: number) =>
    numeric.includes(index) ? "num" : undefined;

  return (
    <figure className="my-10">
      <div
        tabIndex={0}
        role="region"
        aria-label={caption}
        className="overflow-x-auto rounded-card border border-line bg-card"
      >
        <table className="!my-0 text-base">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {columns.map((column, index) => (
                <th key={column} scope="col" className={align(index)}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((value, index) =>
                  index === 0 ? (
                    <th key={index} scope="row" className="font-semibold text-ink">
                      {value}
                    </th>
                  ) : (
                    <td key={index} className={align(index)}>
                      {value}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figcaption
        aria-hidden="true"
        className="mt-3 text-sm leading-relaxed text-ink-muted"
      >
        {caption}
      </figcaption>
    </figure>
  );
}
