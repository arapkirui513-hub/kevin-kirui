import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavPill } from "@/components/layout/NavPill";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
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

      <header className="sticky top-0 z-50 border-b border-line/60 bg-canvas/80 backdrop-blur-md">
        {/* Mobile: name on left, icons + menu button on right.
            md and up: name | centred pill | icons. */}
        <Container className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-3 md:grid-cols-[1fr_auto_1fr] md:py-4">
          <Link
            href="/"
            className="justify-self-start rounded-full font-display text-lg font-semibold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {site.name}
          </Link>

          <NavPill className="md:col-start-2 md:row-start-1 md:justify-self-center" />

          <div className="flex items-center gap-1.5 justify-self-end md:col-start-3 md:row-start-1">
            <SocialIcons />
            <ThemeToggle />
            <MobileNav />
          </div>
        </Container>
      </header>
    </>
  );
}
