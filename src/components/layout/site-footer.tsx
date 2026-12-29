import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { mainNavigation } from "@/lib/navigation";
import { founders } from "@/lib/founders";
import { site } from "@/lib/site";
import { Logo } from "./logo";

const linkStyle = "rounded-sm py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground";
const socialLinks = [
  ...founders.map(({ name, links }) => ({ label: `${name.split(" ")[0]}'s portfolio`, href: links[0]!.href })),
  { label: "Instagram", href: site.instagram },
];

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
            Real full-stack projects you can preview, open in your editor and build on.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-medium">Navigate</h2>
          <ul className="mt-3">
            {mainNavigation.map((item) => (
              <li key={item.href} className="flex">
                <Link href={item.href} className={linkStyle}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* The founders are named on the page, and left out of search results. */}
        <div data-nosnippet="">
          <h2 className="text-sm font-medium">Connect</h2>
          <ul className="mt-3">
            {socialLinks.map((item) => (
              <li key={item.href} className="flex">
                <ExternalLink href={item.href} className={linkStyle}>
                  {item.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5 text-sm text-muted-foreground">
          <p>
            {site.name} is run by{" "}
            <Link href="/about" className="rounded-sm text-foreground underline underline-offset-4">
              two developers
            </Link>
          </p>
          <ul className="flex gap-6">
            <li className="flex">
              <Link href="/privacy" className={linkStyle}>
                Privacy Policy
              </Link>
            </li>
            <li className="flex">
              <Link href="/terms" className={linkStyle}>
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
