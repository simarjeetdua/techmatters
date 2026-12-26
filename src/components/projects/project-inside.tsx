import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { priceLabel } from "@/lib/labels";
import type { ProjectDetails } from "@/types/project";

const headingStyle = "text-3xl font-semibold tracking-tight text-balance sm:text-4xl";

/** How a project works and how to set it up, for signed-in visitors. */
export function ProjectInside({ project }: { project: ProjectDetails }) {
  return (
    <article>
      <header className="container-page py-14 sm:py-20">
        <Link href={`/projects/${project.slug}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          {project.title}
        </Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Inside {project.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-pretty text-muted-foreground">
          How it works, how the parts connect, and how to run it on your computer.
        </p>
        {project.priceInr && (
          <Button asChild size="lg" className="mt-7">
            <Link href={`/projects/${project.slug}/buy`}>Buy for {priceLabel(project.priceInr)}</Link>
          </Button>
        )}
      </header>
      {project.walkthrough.length > 0 && <Walkthrough steps={project.walkthrough} />}
      {project.architecture.length > 0 && <Architecture layers={project.architecture} />}
      {project.setupSteps.length > 0 && <Setup project={project} />}
    </article>
  );
}

function Walkthrough({ steps }: { steps: ProjectDetails["walkthrough"] }) {
  return (
    <section aria-labelledby="walkthrough-title" className="border-y bg-card/40">
      <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="walkthrough-title" className={headingStyle}>
            How it works inside
          </h2>
        </div>
        <ol className="flow relative">
          <span aria-hidden="true" className="absolute top-3 bottom-3 left-[0.6875rem] w-0.5 bg-border">
            <span className="flow-line block size-full bg-primary" />
          </span>
          {steps.map((step) => (
            <li key={step.title} className="relative pb-12 pl-12 last:pb-0">
              <span
                aria-hidden="true"
                className="flow-dot absolute top-1 left-0 size-6 rounded-full border-2 border-primary bg-background"
              />
              <Reveal>
                <h3 className="text-xl font-medium tracking-tight">{step.title}</h3>
                <p className="mt-2 max-w-xl leading-7 text-pretty text-muted-foreground">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Architecture({ layers }: { layers: ProjectDetails["architecture"] }) {
  return (
    <section className="container-page py-16 sm:py-24">
      <h2 className={headingStyle}>Architecture</h2>
      <ol className="mt-10 grid gap-10 lg:auto-cols-fr lg:grid-flow-col">
        {layers.map(({ layer, text }, index) => (
          <li key={layer} className="relative rounded-xl border bg-card p-6 sm:p-7">
            {/* A request travelling to the next layer: down on small screens, across on large ones. */}
            {index < layers.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-full left-10 h-10 w-px overflow-hidden bg-border lg:top-1/2 lg:left-full lg:h-px lg:w-10"
              >
                <span
                  className="request-pulse block size-full bg-primary"
                  style={{ animationDelay: `${index * 700}ms` }}
                />
              </span>
            )}
            <h3 className="text-lg font-medium">{layer}</h3>
            <p className="mt-2 leading-7 text-pretty text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Setup({ project }: { project: ProjectDetails }) {
  return (
    <section className="border-t">
      <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 className={headingStyle}>{project.priceInr ? "Set it up once you have the code" : "Set it up"}</h2>
          <p className="mt-5 leading-7 text-muted-foreground">You need:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-muted-foreground">
            {project.prerequisites.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <ol className="space-y-5">
            {project.setupSteps.map((step) => (
              <li key={step.title} className="rounded-xl border bg-card p-6">
                <h3 className="font-medium">{step.title}</h3>
                {step.note && <p className="mt-2 leading-7 text-muted-foreground">{step.note}</p>}
                <pre
                  tabIndex={0}
                  aria-label={`Commands: ${step.title}`}
                  className="mt-4 overflow-x-auto rounded-lg bg-background p-4 font-mono text-sm leading-7"
                >
                  {[...(step.cwd === "." ? [] : [`cd ${step.cwd}`]), ...step.commands].join("\n")}
                </pre>
              </li>
            ))}
          </ol>
          {project.environmentVariables.length > 0 && (
            <>
              <h3 className="mt-10 font-medium">Environment variables</h3>
              <dl className="mt-4 divide-y border-y">
                {project.environmentVariables.map((variable) => (
                  <div key={`${variable.file}:${variable.name}`} className="grid gap-1 py-4 sm:grid-cols-[1fr_1.5fr] sm:gap-6">
                    <dt className="font-mono text-sm break-all">{variable.name}</dt>
                    <dd className="text-sm leading-6 text-muted-foreground">
                      {variable.description}. {variable.required ? "Required" : "Optional"}, in {variable.file}.
                      {variable.example && <> Example: {variable.example}</>}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
