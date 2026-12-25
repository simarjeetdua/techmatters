import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categoryLabels, difficultyLabels, priceLabel, technologyLabel } from "@/lib/labels";
import type { ProjectDetails } from "@/types/project";
import { ApiConsole } from "./api-console";
import { PurchaseForm } from "./purchase-form";

const headingStyle = "text-3xl font-semibold tracking-tight text-balance sm:text-4xl";

export function ProjectDetailsView({ project }: { project: ProjectDetails }) {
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

      {project.walkthrough.length > 0 && <Walkthrough steps={project.walkthrough} />}

      {more.length > 0 && (
        <section aria-label="More screenshots" className="container-page grid gap-6 pt-16 sm:pt-24">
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

      {project.architecture.length > 0 && <Architecture layers={project.architecture} />}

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

      {project.setupSteps.length > 0 && <Setup project={project} />}
      {project.priceInr && <Purchase project={project} priceInr={project.priceInr} />}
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
                  <a href="#buy">Buy this project</a>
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

function Purchase({ project, priceInr }: { project: ProjectDetails; priceInr: number }) {
  return (
    <section id="buy" aria-labelledby="buy-title" className="border-t bg-card/40">
      <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="buy-title" className={headingStyle}>
            Buy {project.title}
          </h2>
          <p className="mt-6 text-6xl font-semibold tracking-tight text-primary tabular-nums sm:text-7xl">
            {priceLabel(priceInr)}
          </p>
          <p className="mt-6 max-w-md text-lg leading-8 text-pretty text-muted-foreground">
            Pay with any UPI app, such as PhonePe, Google Pay or Paytm. The source code is sent to your email once the payment
            is confirmed.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-6 sm:p-8">
          <PurchaseForm slug={project.slug} />
        </div>
      </div>
    </section>
  );
}
