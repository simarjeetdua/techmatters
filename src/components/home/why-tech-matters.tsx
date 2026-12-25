import { Reveal } from "@/components/motion/reveal";

const reasons = [
  ["No GitHub expertise required", "You can explore, buy and set up a project without ever cloning a repository."],
  ["One clear price", "Each project shows what it costs. Pay it once with any UPI app."],
  ["Real full-stack applications", "Working frontends, backends and databases, not isolated snippets."],
  ["Look before you buy", "See the screens, features and architecture, and try the live demo where there is one."],
  ["Written setup steps", "Commands, folders and environment variables are listed for each project."],
  ["Nothing runs behind your back", "You choose where files go, and you run every command yourself."],
] as const;

export function WhyTechMatters() {
  return (
    <section aria-labelledby="why-title" className="border-y bg-card/40">
      <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="why-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Why TechMatters?
          </h2>
          <p className="mt-4 max-w-sm leading-7 text-muted-foreground">
            Source code is easy to publish and surprisingly hard to get running. This closes that gap.
          </p>
        </div>
        <dl className="divide-y border-y">
          {reasons.map(([title, text]) => (
            <Reveal key={title} className="grid gap-2 py-6 sm:grid-cols-2 sm:gap-8">
              <dt className="font-medium">{title}</dt>
              <dd className="leading-7 text-muted-foreground">{text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
