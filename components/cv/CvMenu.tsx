"use client";

import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";

import { cvFiles } from "./cv-files";

const files = cvFiles("Kevin-Kirui-HealthTech-CV");

type CvMenuProps = {
  className?: string;
};

/**
 * "Download CV" disclosure: a button that shows a list of download
 * links, one per format. Escape closes it and returns focus to the
 * button; clicking or tabbing outside closes it.
 */
export function CvMenu({ className }: CvMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={clsx("relative", className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/80 bg-transparent px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        Download CV
        <svg
          viewBox="0 0 16 16"
          className={clsx(
            "h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-180"
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
          focusable="false"
        >
          <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <ul
        id={listId}
        hidden={!open}
        className="absolute left-1/2 top-full z-20 mt-2 w-full min-w-56 -translate-x-1/2 rounded-card border border-line bg-card-strong p-1.5 text-left shadow-[0_1px_2px_rgb(13_14_17/0.04),0_16px_40px_-20px_rgb(13_14_17/0.3)]"
      >
        {files.map((file) => (
          <li key={file.ext}>
            <a
              href={file.href}
              download={file.filename}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between gap-4 rounded-md px-3.5 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-lilac/30 hover:text-brand focus-visible:bg-lilac/30 focus-visible:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {file.label}
              <span
                aria-hidden="true"
                className="text-xs font-normal text-ink-subtle"
              >
                .{file.ext}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
