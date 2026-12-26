export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Explore Projects", href: "/projects" },
  { label: "Project Ideas", href: "/ideas" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
