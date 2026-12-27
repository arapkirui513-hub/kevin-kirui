import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { home } from "@/data/home";

export function ProofStrip() {
  return (
    <section
      aria-label="Verified proof metrics"
      className="border-y border-tint-border bg-tint py-6 md:py-7"
    >
      <Container>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {home.proofStrip.map((item) => {
            if (item.href) {
              return (
                <li key={item.label} className="min-w-0">
                  <Link
                    href={item.href}
                    className="group -m-2.5 flex h-full flex-col justify-between rounded-card p-2.5 transition-colors duration-150 hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <div>
                      <p className="font-mono text-2xl font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-brand md:text-[1.75rem]">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm text-ink-muted transition-colors duration-150 group-hover:text-ink">
                        {item.label}
                      </p>
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                      <span>{item.linkText || "Explore"}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        &rarr;
                      </span>
                    </span>
                  </Link>
                </li>
              );
            }

            return (
              <li key={item.label} className="min-w-0">
                <p className="font-mono text-2xl font-semibold tracking-tight text-ink md:text-[1.75rem]">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{item.label}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
