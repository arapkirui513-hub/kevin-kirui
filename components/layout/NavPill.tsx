"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

// The site's primary navigation. "About" is the homepage (/) and
// "Projects" points at /work.
export const navItems = [
  { label: "About", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "TIL", href: "/til" },
  { label: "Contact", href: "/contact" },
] as const;

export function isNavItemActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/" || pathname === "/about";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

type NavPillProps = {
  className?: string;
};

export function NavPill({ className }: NavPillProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className={clsx("hidden md:block", className)}
    >
      <ul className="flex items-center gap-0.5 rounded-full border border-line bg-card p-1 shadow-[0_1px_2px_rgb(13_14_17/0.04)] backdrop-blur">
        {navItems.map((item) => {
          const active = isNavItemActive(pathname, item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:px-4",
                  active
                    ? "bg-ink text-canvas"
                    : "text-ink-muted hover:bg-card-strong hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
