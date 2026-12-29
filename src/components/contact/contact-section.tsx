import { ArrowUpRightIcon } from "lucide-react";
import { founders } from "@/lib/founders";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ContactForm } from "./contact-form";

const channels = [
  ...founders.map(({ name, links }) => ({
    label: `${name.split(" ")[0]} on LinkedIn`,
    detail: "Best for work and services",
    href: links.find((link) => link.label === "LinkedIn")!.href,
  })),
  { label: "Instagram", detail: "Best for a quick question", href: site.instagram },
];

export function ContactSection({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section aria-labelledby="contact-title" className={cn(Heading === "h2" && "border-t")}>
      <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <Heading id="contact-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Let&apos;s talk about your project
          </Heading>
          <p className="mt-5 max-w-md text-lg leading-8 text-pretty text-muted-foreground">
            Ask about a project, suggest a collaboration, or request custom development. Your message comes
            straight to us.
          </p>
          <div data-nosnippet="" className="mt-10">
            <ul className="divide-y border-y">
              {channels.map((channel) => (
                <li key={channel.href}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 py-4"
                  >
                    <span>
                      <span className="block font-medium">{channel.label}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{channel.detail}</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-5 text-muted-foreground transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
