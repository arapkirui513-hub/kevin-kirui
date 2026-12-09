"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

// The site's primary navigation. "Projects" points at /work.
const items = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

function isActive(pathname: string, href: string) {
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
      className={clsx("min-w-0 max-w-full", className)}
    >
      <ul className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-line bg-card p-1 shadow-[0_1px_2px_rgb(13_14_17/0.04)] backdrop-blur">
        {items.map((item) => {
          const active = isActive(pathname, item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "block whitespace-nowrap rounded-full px-1.5 py-2 text-xs font-medium max-[339px]:px-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand min-[380px]:px-3.5 min-[380px]:text-sm sm:px-4",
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
