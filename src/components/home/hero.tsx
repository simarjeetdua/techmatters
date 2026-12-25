import { CheckIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { categoryLabels, difficultyLabels } from "@/lib/labels";
import type { ProjectSummary } from "@/types/project";
import { HeroDemo } from "./hero-demo";

// Placed fully outside the demo, clear of its controls even at the end of the float.
const floatingLabels = [
  { name: "Next.js", position: "-top-11 left-8", delay: "0s" },
  { name: "MongoDB", position: "-top-12 right-20", delay: "-1.6s" },
  { name: "Docker", position: "-bottom-14 left-16", delay: "-2.8s" },
  { name: "LangChain", position: "right-10 -bottom-12", delay: "-0.9s" },
];

export function Hero({ projects, total }: { projects: ProjectSummary[]; total: number }) {
  // The demo searches for React, so it lists projects that really use it. PrepFlow leads because
  // the next step shows its screenshots.
  const demoProjects = projects
    .filter((project) => project.technologies.includes("react"))
    .sort((a, b) => Number(b.slug === "prepflow") - Number(a.slug === "prepflow"))
    .slice(0, 3)
    .map((project) => ({
      slug: project.slug,
      title: project.title,
      meta: `${categoryLabels[project.category]}, ${difficultyLabels[project.difficulty].toLowerCase()}`,
    }));

  return (
    <section aria-labelledby="hero-title" className="relative border-t">
      <div aria-hidden="true" className="hero-grid" />
      <div className="container-page relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-28">
        <div>
          <h1
            id="hero-title"
            className="text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
          >
            Book Your Next <span className="whitespace-nowrap">Full-Stack</span> Project
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-pretty text-muted-foreground">
            Stop searching through repositories. Discover, preview, and buy real-world projects, with setup steps included.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/projects">Explore Projects</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/sign-in">Get Started</Link>
            </Button>
          </div>
          <ul className="mt-9 space-y-2 text-sm text-muted-foreground">
            {[
              `${total} ${total === 1 ? "project" : "projects"} to explore`,
              "Free account, and you pay only for a project you want",
              "No GitHub experience required",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckIcon className="size-4 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="animate-rise relative min-w-0" style={{ animationDelay: "120ms" }}>
          <HeroDemo projects={demoProjects} />
          <div aria-hidden="true" className="hidden lg:block">
            {floatingLabels.map((label) => (
              <span
                key={label.name}
                style={{ animationDelay: label.delay }}
                className={`animate-float absolute rounded-md border bg-popover px-3 py-1.5 font-mono text-xs shadow-lg shadow-black/40 ${label.position}`}
              >
                {label.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
