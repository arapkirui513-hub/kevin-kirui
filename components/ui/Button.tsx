import type { ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  download?: boolean | string;
  className?: string;
  target?: string;
  rel?: string;
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const variants = {
  primary: "bg-brand text-on-brand hover:bg-brand-hover",
  secondary:
    "border border-line-strong bg-card text-ink hover:border-brand hover:text-brand",
} as const;

export function Button({
  href,
  children,
  variant = "primary",
  download,
  className,
  target,
  rel,
}: ButtonProps) {
  const classes = clsx(baseStyles, variants[variant], className);

  if (download) {
    return (
      <a
        href={href}
        download={download === true ? "" : download}
        className={classes}
        target={target}
        rel={rel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} target={target} rel={rel} className={classes}>
      {children}
    </Link>
  );
}
