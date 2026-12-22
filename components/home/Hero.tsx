import Image from "next/image";

import Section from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { CvMenu } from "@/components/cv/CvMenu";

import { home } from "@/data/home";
import { site } from "@/data/site";

const proofMetrics = [
  { value: "36.0 min", label: "Median signal-to-action" },
  { value: "35.8%", label: "Met response target" },
  { value: "500", label: "Synthetic ICU events" },
] as const;

export function Hero() {
  return (
    <Section
      spacing="spacious"
      className="pt-16 md:pt-24"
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

          <div className="mt-12 w-full max-w-2xl rounded-panel border border-line bg-card p-5 text-left shadow-[0_1px_2px_rgb(13_14_17/0.04)] sm:p-6">
            <dl className="grid grid-cols-1 gap-4 border-b border-line pb-4 sm:grid-cols-3">
              {proofMetrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="text-xs font-medium text-ink-subtle">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 font-mono text-xl font-semibold tracking-tight text-ink">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
              <p>{home.hero.proof}</p>
              <p className="text-ink">{home.hero.credibility}</p>
            </div>

            <TextLink
              href="/work/clinical-workflow-signal-audit"
              className="mt-4"
            >
              Inspect the ICU signal audit
            </TextLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
