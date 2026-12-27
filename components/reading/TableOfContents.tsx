"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import clsx from "clsx";

type Heading = {
  id: string;
  text: string;
};

type TableOfContentsProps = {
  headings: Heading[];
};

export function TableOfContents({
  headings,
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const elements = headings
      .map((heading) =>
        document.getElementById(heading.id)
      )
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find(
          (entry) => entry.isIntersecting
        );

        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
      }
    );

    elements.forEach((element) =>
      observer.observe(element)
    );

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className="sticky top-24 hidden lg:block">
      <h2 className="label mb-4">
        On this page
      </h2>

      <nav aria-label="Table of contents">
        <ul className="space-y-3">
          {headings.map((heading) => (
            <li key={heading.id}>
              <Link
                href={`#${heading.id}`}
                className={clsx(
                  "block border-l-2 pl-3 text-sm transition-all duration-200",
                  activeId === heading.id
                    ? "border-brand font-medium text-brand"
                    : "border-transparent text-ink-muted hover:border-brand hover:text-brand"
                )}
              >
                {heading.text}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export function MobileTableOfContents({ headings }: TableOfContentsProps) {
  if (headings.length === 0) {
    return null;
  }

  return (
    <details className="mb-10 rounded-card border border-line bg-card p-4 lg:hidden">
      <summary className="cursor-pointer list-none font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink flex items-center justify-between gap-2">
        <span>On this page ({headings.length} sections)</span>
        <span aria-hidden="true" className="text-brand">+</span>
      </summary>
      <nav aria-label="Table of contents" className="mt-4 border-t border-line pt-3">
        <ul className="space-y-2">
          {headings.map((heading) => (
            <li key={heading.id}>
              <Link
                href={`#${heading.id}`}
                className="block rounded-sm py-1 text-sm text-ink-muted transition-colors hover:text-brand"
              >
                {heading.text}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}