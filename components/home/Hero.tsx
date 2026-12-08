import Image from "next/image";

import Section from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CvMenu } from "@/components/cv/CvMenu";

import { home } from "@/data/home";
import { site } from "@/data/site";

export function Hero() {
  return (
    <Section
      spacing="spacious"
      className="pt-20 md:pt-28"
    >
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Image
            src={site.author.headshot}
            alt={site.author.name}
            width={112}
            height={112}
            priority
            className="mb-8 h-24 w-24 rounded-full border-4 border-lilac object-cover md:h-28 md:w-28"
          />

          <h1 className="display">
            Hi, I&apos;m {site.author.name}
          </h1>

          <p className="label mt-6 md:mt-8">
            {site.author.role}
          </p>

          <p className="mt-2 text-sm text-ink-muted md:text-base">
            {home.hero.subtitle}
          </p>

          <p className="mt-5 max-w-2xl text-xl font-medium leading-snug tracking-tight text-ink md:text-2xl">
            {home.hero.title}
          </p>

          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
            <Button href="#projects">View Projects</Button>

            <CvMenu />
          </div>

          <div className="mt-12 max-w-xl space-y-2 text-sm leading-relaxed text-ink-muted">
            <p>{home.hero.proof}</p>
            <p>{home.hero.credibility}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
