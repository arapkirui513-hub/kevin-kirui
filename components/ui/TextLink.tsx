import type { ComponentProps, ReactNode } from "react";

import Link from "next/link";
import clsx from "clsx";

type TextLinkProps = ComponentProps<typeof Link> & {
  children: ReactNode;
  showArrow?: boolean;
};

export function TextLink({
  children,
  className,
  showArrow = true,
  ...props
}: TextLinkProps) {
  return (
    <Link
      {...props}
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-sm py-1.5 -my-1.5 text-sm font-semibold text-brand transition-colors duration-200 hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
        className,
      )}
    >
      <span>{children}</span>

      {showArrow && <span aria-hidden="true">→</span>}
    </Link>
  );
}
