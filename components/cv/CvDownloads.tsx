import clsx from "clsx";

import { cvFiles, cvs } from "./cv-files";

type CvDownloadsProps = {
  /** Heading level for each CV title, to fit the page outline. */
  headingLevel?: "h2" | "h3";
  className?: string;
};

/** Both CVs, each with a download link per format. */
export function CvDownloads({
  headingLevel = "h3",
  className,
}: CvDownloadsProps) {
  const Heading = headingLevel;

  return (
    <div className={clsx("grid gap-4 sm:grid-cols-2", className)}>
      {cvs.map((cv) => (
        <div
          key={cv.id}
          className="rounded-card border border-line bg-card p-5"
        >
          <Heading
            id={`cv-${cv.id}`}
            className="text-base font-semibold text-ink"
          >
            {cv.title}
          </Heading>

          <ul
            aria-labelledby={`cv-${cv.id}`}
            className="mt-3 flex flex-wrap gap-1.5"
          >
            {cvFiles(cv.base).map((file) => (
              <li key={file.ext}>
                <a
                  href={file.href}
                  download={file.filename}
                  className="inline-flex min-h-9 items-center whitespace-nowrap rounded-full border border-line-strong px-3 text-[0.8125rem] font-medium text-ink transition-colors duration-200 hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  {file.label}
                  <span className="sr-only">, {cv.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
