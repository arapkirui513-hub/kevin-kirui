import Section from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

import { home } from "@/data/home";

export function CTA() {
  return (
    <Section spacing="compact">
      <Container>
        <div className="flex flex-col gap-6 rounded-panel border border-tint-border bg-tint p-7 sm:flex-row sm:items-center sm:justify-between md:p-10">
          <div className="max-w-xl">
            <p className="label">{home.cta.eyebrow}</p>
            <h2 className="h2 mt-2">{home.cta.title}</h2>
            <p className="body mt-3 text-ink-muted">{home.cta.description}</p>
          </div>

          <div className="shrink-0">
            <Button href={home.cta.button.href}>
              {home.cta.button.label}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
