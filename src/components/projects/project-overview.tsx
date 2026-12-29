import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categoryLabels, difficultyLabels, priceLabel, technologyLabel } from "@/lib/labels";
import type { ProjectDetails } from "@/types/project";
import { ApiConsole } from "./api-console";

/** Whether the signed-in page has anything to show. */
const hasInside = (project: ProjectDetails) =>
  project.walkthrough.length > 0 || project.architecture.length > 0 || project.setupSteps.length > 0;

const headingStyle = "text-3xl font-semibold tracking-tight text-balance sm:text-4xl";

/** The public page. The walkthrough, architecture and setup steps are on the signed-in page, see ProjectInside. */
export function ProjectOverview({ project }: { project: ProjectDetails }) {
  const cover = project.screenshots.find((screenshot) => screenshot.device === "desktop");
  const phone = project.screenshots.find((screenshot) => screenshot.device === "mobile");
  const more = project.screenshots.filter((screenshot) => screenshot !== cover && screenshot !== phone);

  return (
    <article>
      <Opening project={project} cover={cover} phone={phone} />

      <section className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h2 className={headingStyle}>About this project</h2>
          <p className="mt-6 text-lg leading-8 text-pretty text-muted-foreground">{project.fullDescription}</p>
        </div>
        <div>
          <h3 className="text-lg font-medium">What it does</h3>
          <ul className="mt-4 divide-y border-y">
            {project.features.map((feature) => (
              <li key={feature} className="py-3 leading-7">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {more.length > 0 && (
        <section aria-label="More screenshots" className="container-page grid gap-6 pb-16 sm:pb-24">
          {more.map((screenshot) => (
            <Reveal key={screenshot.url}>
              <Image
                src={screenshot.url}
                alt={screenshot.alt}
                width={screenshot.width}
                height={screenshot.height}
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="h-auto w-full rounded-xl border"
              />
            </Reveal>
          ))}
        </section>
      )}

      {project.objectives.length > 0 && (
        <section className="container-page grid gap-10 pb-16 sm:pb-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className={headingStyle}>What you can learn from the code</h2>
          <ul className="divide-y border-y text-lg">
            {project.objectives.map((objective, index) => (
              <li key={objective}>
                <Reveal index={index} className="py-5 leading-7">
                  {objective}
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      <NextSteps project={project} />
    </article>
  );
}

interface OpeningProps {
  project: ProjectDetails;
  cover?: ProjectDetails["screenshots"][number];
  phone?: ProjectDetails["screenshots"][number];
}

function Opening({ project, cover, phone }: OpeningProps) {
  return (
    <header className="relative -mt-16 overflow-hidden border-b pt-16">
      <div aria-hidden="true" className="hero-grid" />
      <div className="container-page relative pt-10 sm:pt-14">
        <Link href="/projects" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          All projects
        </Link>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <div>
            <h1 className="-mb-[0.14em] overflow-hidden pb-[0.14em] text-[clamp(2.75rem,8vw,6rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance">
              <span className="name-rise block">{project.title}</span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg leading-8 text-pretty text-muted-foreground" style={{ animationDelay: "120ms" }}>
              {project.shortDescription}
            </p>
          </div>
          <div className="animate-rise" style={{ animationDelay: "220ms" }}>
            {project.priceInr && (
              <p>
                <span className="block text-sm text-muted-foreground">Price for the full source code</span>
                <span className="mt-1 block text-5xl font-semibold tracking-tight text-primary tabular-nums">
                  {priceLabel(project.priceInr)}
                </span>
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              {project.priceInr && (
                <Button asChild size="lg">
                  <Link href={`/projects/${project.slug}/buy`}>Buy this project</Link>
                </Button>
              )}
              {!project.priceInr && (
                <Button asChild size="lg">
                  <Link href="/contact">Ask about this project</Link>
                </Button>
              )}
              {project.liveUrl && (
                <Button asChild size="lg" variant="outline">
                  <ExternalLink href={project.liveUrl}>Live demo</ExternalLink>
                </Button>
              )}
              {project.repositoryUrl && (
                <Button asChild size="lg" variant="outline">
                  <ExternalLink href={project.repositoryUrl}>Source code</ExternalLink>
                </Button>
              )}
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-sm text-muted-foreground">
            {categoryLabels[project.category]}, {difficultyLabels[project.difficulty].toLowerCase()}
            {project.founder && <span data-nosnippet="">. A project by {project.founder}</span>}
          </p>
          <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
            {project.technologies.map((technology, index) => (
              <li key={technology} className="animate-rise flex" style={{ animationDelay: `${300 + index * 45}ms` }}>
                <Badge variant="outline">{technologyLabel(technology)}</Badge>
              </li>
            ))}
          </ul>
        </div>

        {/* The preview starts tilted back and settles flat, then the phone slides in beside it. */}
        <div className="stage mt-12 pb-12 sm:pb-16">
          {cover ? (
            <div className="relative">
              <div className="stage-screen overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/60">
                <Image
                  src={cover.url}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  preload
                  sizes="(min-width: 1152px) 1088px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              {phone && (
                <div className="stage-phone absolute right-[4%] -bottom-6 w-[21%] overflow-hidden rounded-lg border-2 border-foreground/25 shadow-2xl shadow-black sm:-bottom-8 sm:w-[17%] sm:rounded-2xl">
                  <Image
                    src={phone.url}
                    alt={phone.alt}
                    width={phone.width}
                    height={phone.height}
                    sizes="(min-width: 1152px) 190px, 21vw"
                    className="h-auto w-full"
                  />
                </div>
              )}
            </div>
          ) : (
            project.apiEndpoints.length > 0 && (
              <div className="stage-screen">
                <ApiConsole endpoints={project.apiEndpoints} />
              </div>
            )
          )}
        </div>
      </div>
    </header>
  );
}

/** Both links lead to pages that need an account, and say so before the visitor clicks. */
function NextSteps({ project }: { project: ProjectDetails }) {
  const inside = hasInside(project);
  if (!inside && !project.priceInr) return null;
  return (
    <section aria-label="Next steps" className="border-t bg-card/40">
      <div className="container-page grid gap-12 py-16 sm:py-24 lg:auto-cols-fr lg:grid-flow-col lg:gap-20">
        {project.priceInr && (
          <div className="flex flex-col items-start">
            <h2 className={headingStyle}>Buy {project.title}</h2>
            <p className="mt-6 text-6xl font-semibold tracking-tight text-primary tabular-nums sm:text-7xl">
              {priceLabel(project.priceInr)}
            </p>
            <p className="mt-6 max-w-md text-lg leading-8 text-pretty text-muted-foreground">
              Sign in with a free account, then pay with any UPI app. The source code is sent to your email once the payment is
              confirmed.
            </p>
            <Button asChild size="lg" className="mt-7">
              <Link href={`/projects/${project.slug}/buy`}>Buy for {priceLabel(project.priceInr)}</Link>
            </Button>
          </div>
        )}
        {inside && (
          <div className="flex flex-col items-start">
            <h2 className={headingStyle}>See how it is built</h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-pretty text-muted-foreground">
              A free account opens the architecture, a walkthrough of how it works, and every setup step.
            </p>
            <Button asChild size="lg" variant="outline" className="mt-7">
              <Link href={`/projects/${project.slug}/inside`}>See inside {project.title}</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
