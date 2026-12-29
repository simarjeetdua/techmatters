import { ExternalLink } from "@/components/external-link";
import { Reveal } from "@/components/motion/reveal";
import { founders } from "@/lib/founders";
import { site } from "@/lib/site";

// One line from each founder, meeting in the middle.
const lines = ["M250 0V34C250 74 500 46 500 92", "M750 0V34C750 74 500 46 500 92"];

export function Founders() {
  return (
    <section aria-labelledby="founders-title" data-nosnippet="" className="border-t bg-card/40">
      <div className="container-page py-16 sm:py-24">
        <h2 id="founders-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Two developers, one startup
        </h2>
        <ul className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-2 md:gap-0">
          {founders.map((founder, index) => (
            <li key={founder.name} className="md:px-10 md:text-center">
              <Reveal index={index * 2}>
                <h3 className="text-2xl font-semibold tracking-tight">{founder.name}</h3>
                <p className="mx-auto mt-4 max-w-md leading-7 text-pretty text-muted-foreground max-md:mx-0">{founder.about}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
                  {founder.links.map((link) => (
                    <li key={link.href}>
                      <ExternalLink
                        href={link.href}
                        aria-label={`${link.label} of ${founder.name} (opens in a new tab)`}
                        className="rounded-sm text-sm underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-primary"
                      >
                        {link.label}
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
        {/* The lines draw themselves and carry a light, like the service drawings. */}
        <Reveal index={2} className="service mt-10 md:mt-8 md:text-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 96"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            className="service-diagram hidden h-auto w-full md:block"
            style={{ "--tone": "var(--primary)" } as React.CSSProperties}
          >
            {lines.map((d) => (
              <g key={d}>
                <path d={d} pathLength="1" className="service-wire" />
                <path d={d} pathLength="1" className="service-light" />
              </g>
            ))}
          </svg>
          <p className="text-lg font-medium md:mt-5">{site.name}</p>
          <p className="mt-2 max-w-md leading-7 text-pretty text-muted-foreground md:mx-auto">
            We build and support every service together, so you deal with the people who write your code.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
