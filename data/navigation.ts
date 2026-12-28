export const navItems = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export function isNavItemActive(pathname: string, href: string) {
  if (href === "/blog" && (pathname === "/til" || pathname.startsWith("/til/"))) {
    return true;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
