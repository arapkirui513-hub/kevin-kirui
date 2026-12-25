import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CvMenu } from "@/components/cv/CvMenu";
import { TextLink } from "@/components/ui/TextLink";
import { home } from "@/data/home";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <Container>
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
          <div className="max-w-2xl">
            <p className="label">{home.hero.role}</p>

            <h1 className="display mt-3">{site.author.name}</h1>

            <p className="body-lg mt-4 text-ink-muted">
              {home.hero.valueProp}
            </p>

            <div className="mt-4">
              <TextLink href={home.hero.clinicalCta.href}>
                {home.hero.clinicalCta.label}
              </TextLink>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={home.hero.primaryCta.href}>
                {home.hero.primaryCta.label}
              </Button>

              <CvMenu />
            </div>
          </div>

          <Image
            src={site.author.headshot}
            alt={site.author.name}
            width={160}
            height={160}
            priority
            className="h-24 w-24 shrink-0 rounded-full border-2 border-tint-border object-cover sm:h-32 sm:w-32 md:h-36 md:w-36"
          />
        </div>
      </Container>
    </section>
  );
}
