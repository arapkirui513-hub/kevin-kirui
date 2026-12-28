import Image from "next/image";

import { CvMenu } from "@/components/cv/CvMenu";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { home } from "@/data/home";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
          <div className="max-w-2xl">
            <p className="label">
              {site.author.name} · {home.hero.role}
            </p>

            <h1 className="display mt-3">{home.hero.headline}</h1>

            <p className="body-lg mt-4 text-ink-muted">{home.hero.subline}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href={home.hero.primaryCta.href}
                className="w-full sm:w-auto"
              >
                {home.hero.primaryCta.label}
              </Button>

              <CvMenu className="w-full sm:w-auto" />
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-2 font-medium text-ink">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-brand"
                />
                {home.hero.availability.label}
              </span>
              <span>{home.hero.availability.detail}</span>
              <TextLink href={home.hero.availability.href}>
                {home.hero.availability.cta}
              </TextLink>
            </p>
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
