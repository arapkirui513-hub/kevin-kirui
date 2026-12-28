"use client";

import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";

import { cvFiles, cvs } from "./cv-files";

type CvMenuProps = {
  className?: string;
};

/**
 * "Download CV" disclosure: a button that shows a list of download
 * links, grouped by CV version (Healthcare AI and Biomedical Engineering).
 * Escape closes it and returns focus to the button; clicking or tabbing
 * outside closes it.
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
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-card px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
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

      <div
        id={listId}
        hidden={!open}
        className="absolute bottom-full left-0 z-20 mb-2 w-full max-w-[calc(100vw-3rem)] rounded-card border border-line bg-card p-2 text-left shadow-[0_1px_2px_rgb(15_23_42/0.05),0_16px_40px_-20px_rgb(15_23_42/0.2)] sm:bottom-auto sm:top-full sm:mb-0 sm:mt-2 sm:w-80"
      >
        {cvs.map((cv, cvIndex) => (
          <div
            key={cv.id}
            className={clsx(cvIndex > 0 && "mt-2 border-t border-line pt-2")}
          >
            <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              {cv.title}
            </p>
            <ul>
              {cvFiles(cv.base).map((file, index) => (
                <li key={file.ext}>
                  <a
                    href={file.href}
                    download={file.filename}
                    onClick={() => setOpen(false)}
                    className="flex min-h-10 items-center justify-between gap-3 rounded-md px-2.5 py-2 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-tint hover:text-brand focus-visible:bg-tint focus-visible:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <span>
                      {file.label}
                      {index === 0 && (
                        <span className="ml-1.5 text-[11px] font-normal text-ink-subtle">
                          Primary
                        </span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[11px] font-normal text-ink-subtle"
                    >
                      .{file.ext}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
