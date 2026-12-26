"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useSyncExternalStore } from "react";
import { AccountControl } from "@/components/account/account-control";
import { isActivePath, mainNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * On routes with parameters the address is unknown while prerendering. The fallback is the same
 * header without a highlighted link, so nothing moves when the address arrives.
 */
export function SiteHeader() {
  return (
    <Suspense fallback={<Header pathname="" />}>
      <HeaderWithPathname />
    </Suspense>
  );
}

function HeaderWithPathname() {
  return <Header pathname={usePathname()} />;
}

function Header({ pathname }: { pathname: string }) {
  // A boolean snapshot, so scrolling re-renders only when the threshold is crossed.
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false,
  );

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "sticky top-0 z-40 border-b border-transparent transition-[background-color,border-color] duration-300",
        scrolled && "border-border bg-background/85 backdrop-blur-md",
      )}
    >
      <span aria-hidden="true" className="reading-progress" />
      <div className="container-page flex h-16 items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex">
          <Logo />
        </div>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                  className="group relative block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out-soft group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3 justify-self-end">
          <AccountControl />
          <MobileMenu pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
