import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { NavPill } from "@/components/layout/NavPill";
import { site } from "@/data/site";

export function Header() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-3 focus:text-on-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        Skip to main content
      </a>

      {/* Sticky from md up only; on phones the two-row header scrolls away. */}
      <header className="relative z-50 border-b md:sticky md:top-0 border-line/60 bg-canvas/70 backdrop-blur-md">
        {/* Mobile: name + icons on one row, pill on its own row below.
            md and up: name | centred pill | icons. */}
        {/* Below 340px the gutter drops to 16px so the five-item pill fits. */}
        <Container className="max-[339px]:px-4 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 py-3 md:grid-cols-[1fr_auto_1fr] md:py-4">
          <Link
            href="/"
            className="justify-self-start rounded-full font-display text-lg font-semibold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {site.name}
          </Link>

          <NavPill className="col-span-2 row-start-2 justify-self-center md:col-span-1 md:col-start-2 md:row-start-1" />

          <SocialIcons className="justify-self-end md:col-start-3 md:row-start-1" />
        </Container>
      </header>
    </>
  );
}
