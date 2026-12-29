import clsx from "clsx";

import { certificates, formatIssued, verifyUrl } from "./certificate-list";

const linkClass =
  "inline-flex min-h-10 items-center rounded-full border border-line-strong px-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

type CertificatesProps = {
  className?: string;
};

/** Certificate cards, each linking to its PDF and its issuer's verify page. */
export function Certificates({ className }: CertificatesProps) {
  return (
    <div className={clsx("grid gap-4 sm:grid-cols-2", className)}>
      {certificates.map((certificate) => (
        <div
          key={certificate.key}
          className="rounded-card border border-line bg-card p-5"
        >
          <h3
            id={`certificate-${certificate.key}`}
            className="text-base font-semibold text-ink"
          >
            {certificate.title}
          </h3>

          <p className="mt-1 text-sm text-ink-muted">{certificate.issuer}</p>

          <dl className="mt-3 space-y-1 text-sm text-ink-muted">
            <div>
              <dt className="inline">Issued </dt>
              <dd className="inline">
                <time dateTime={certificate.issued}>
                  {formatIssued(certificate.issued)}
                </time>
              </dd>
            </div>
            {certificate.id ? (
              <div>
                <dt className="inline">ID </dt>
                <dd className="inline font-mono text-xs">{certificate.id}</dd>
              </div>
            ) : null}
          </dl>

          {certificate.href || certificate.id ? (
            <ul
              aria-labelledby={`certificate-${certificate.key}`}
              className="mt-4 flex flex-wrap gap-2"
            >
              {certificate.href ? (
                <li>
                  <a
                    href={certificate.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    View certificate
                    <span className="sr-only">
                      , {certificate.title} (opens in a new tab)
                    </span>
                  </a>
                </li>
              ) : null}
              {certificate.id ? (
                <li>
                  <a
                    href={verifyUrl(certificate.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Verify
                    <span className="sr-only">
                      {" "}
                      {certificate.title} on FlyRank (opens in a new tab)
                    </span>
                  </a>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
  );
}
