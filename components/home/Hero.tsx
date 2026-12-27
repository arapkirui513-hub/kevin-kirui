import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CvMenu } from "@/components/cv/CvMenu";
import { home } from "@/data/home";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
          <div className="max-w-2xl">
            {home.hero.storyPill && (
              <div className="mb-4">
                <Link
                  href={home.hero.storyPill.href}
                  className="group inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-tint-border bg-tint/80 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75 motion-reduce:hidden" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                    </span>
                    <span>{home.hero.storyPill.label}</span>
                  </span>
                  <span className="whitespace-nowrap font-semibold text-brand transition-transform duration-150 group-hover:translate-x-0.5">
                    {home.hero.storyPill.cta} <span aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              </div>
            )}

            <p className="label">{home.hero.role}</p>

            <h1 className="display mt-3">{site.author.name}</h1>

            <p className="body-lg mt-4 text-ink-muted">
              {home.hero.valueProp}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={home.hero.primaryCta.href}>
                {home.hero.primaryCta.label}
              </Button>

              <Button
                variant="secondary"
                href={home.hero.secondaryCta.href}
              >
                <span>{home.hero.secondaryCta.label}</span>
                <span aria-hidden="true">&rarr;</span>
              </Button>

              <CvMenu />
            </div>
          </div>

          <Image
            src={site.author.headshot}
            alt={site.author.name}
            width={160}
            height={160}
            preload
            className="h-28 w-28 shrink-0 rounded-full border-2 border-tint-border object-cover ring-4 ring-tint sm:h-36 sm:w-36 md:h-40 md:w-40"
          />
        </div>
      </Container>
    </section>
  );
}
