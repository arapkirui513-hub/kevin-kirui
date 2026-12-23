import { Container } from "@/components/ui/Container";
import { home } from "@/data/home";

export function ProofStrip() {
  return (
    <section
      aria-label="Verified proof metrics"
      className="border-y border-tint-border bg-tint py-6 md:py-7"
    >
      <Container>
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {home.proofStrip.map((item) => (
            <div key={item.label} className="min-w-0">
              <dd className="font-mono text-2xl font-semibold tracking-tight text-ink md:text-[1.75rem]">
                {item.value}
              </dd>
              <dt className="mt-1 text-sm text-ink-muted">{item.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
