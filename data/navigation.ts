export const navItems = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "TIL", href: "/til" },
  { label: "Contact", href: "/contact" },
] as const;

export function isNavItemActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
