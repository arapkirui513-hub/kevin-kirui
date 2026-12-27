import Link from "next/link";

import { verifyUrl } from "@/components/certificates/certificate-list";
import { Container } from "@/components/ui/Container";
import { HeartbeatDivider } from "@/components/ui/HeartbeatDivider";
import { navItems } from "@/data/navigation";
import { site } from "@/data/site";
import { socialLinks } from "@/data/social-links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-line bg-card">
      <Container className="py-12">
        <HeartbeatDivider className="mb-8" />

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">
              {site.name}
            </h2>

            <p className="mt-2 max-w-md text-sm text-ink-muted">
              {site.description}
            </p>

            <p className="mt-4 text-sm text-ink-subtle">
              © {year} {site.name}
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            {/* FlyRank verified credential */}
            <a
              href={verifyUrl("FR-D11-6E49A-BC453")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Verify Kevin Kirui's FlyRank AI Internship credential FR-D11-6E49A-BC453 (opens in a new tab)"
              className="group inline-flex max-w-full items-center gap-3.5 rounded-[20px] border border-line bg-canvas px-4 py-3.5 shadow-[0_1px_2px_rgb(15_23_42/0.05)] transition-colors duration-200 hover:border-brand max-[359px]:flex-wrap max-[359px]:gap-y-2.5"
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 96 96"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
                className="block h-10 w-10 shrink-0"
              >
                <rect width="96" height="96" rx="22" fill="#051F21" />
                <path
                  d="M28.2354 74.2202V67.9039C29.6419 68.4369 31.3724 68.7055 33.4311 68.7055C35.3235 68.7055 36.8153 68.2396 37.8979 67.3079C38.9805 66.3762 39.9566 64.8695 40.8218 62.792L42.6887 58.3139L29.8976 29.2879C35.0038 29.2879 39.6028 32.3307 41.5294 36.9893L47.0746 50.3985L56.0126 28.6038C57.9221 23.9452 62.5168 20.894 67.6187 20.894L50.0795 63.5936C48.4556 67.5933 46.5205 70.5102 44.2743 72.3484C42.0281 74.1867 39.1169 75.1058 35.5451 75.1058C32.6212 75.1058 30.1875 74.812 28.2354 74.2244V74.2202Z"
                  fill="#54E399"
                />
              </svg>

              <span className="flex min-w-0 flex-col gap-0.5 leading-tight">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  FlyRank AI Internship
                </span>

                <span className="whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em] text-ink">
                  Verified credential
                </span>

                <span className="font-mono text-xs text-brand">
                  FR-D11-6E49A-BC453
                </span>
              </span>

              <span className="ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-tint-border bg-tint px-3 py-1.5 text-xs font-semibold text-brand transition-colors group-hover:border-brand max-[359px]:ml-[54px]">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  focusable="false"
                  className="block shrink-0"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M7.9 12.3l2.8 2.8 5.4-5.8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Verify
              </span>
            </a>

            {/* Footer navigation & social links */}
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block rounded-sm py-1.5 transition-colors hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-sm py-1.5 transition-colors hover:text-brand"
                  >
                    GitHub
                  </a>
                </li>

                <li>
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-sm py-1.5 transition-colors hover:text-brand"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  );
}