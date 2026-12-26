import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProjectWall } from "./project-wall";

const headline = ["Explore.", "Suggest.", "Buy."];

export function PortfolioIntro() {
  return (
    <section aria-labelledby="portfolio-title" className="relative -mt-16 overflow-hidden border-b pt-16">
      <div className="container-page grid py-14 sm:py-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="relative z-10">
          <h2
            id="portfolio-title"
            aria-label={headline.join(" ")}
            className="text-[clamp(3.4rem,11vw,8rem)] leading-[0.92] font-semibold tracking-[-0.055em]"
          >
            {headline.map((word, index) => (
              <span key={word} aria-hidden="true" className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="name-rise block" style={{ animationDelay: `${index * 90}ms` }}>
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-lg text-2xl leading-snug font-medium tracking-tight text-balance sm:text-[1.75rem]">
            Software that already works, with every line of its source code.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-8 text-pretty text-muted-foreground">
            TechMatters sells complete full-stack and AI projects, and builds new ones to order. See how each one works,
            buy the code, or tell us what you need.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/projects">Explore projects</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Suggest a project</Link>
            </Button>
          </div>
        </div>
      </div>
      <ProjectWall />
    </section>
  );
}
