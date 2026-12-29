import type { Metadata } from "next";
import Link from "next/link";
import { Founders } from "@/components/about/founders";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Why TechMatters exists",
  description:
    "TechMatters is a two-person startup in Indore, India. We sell complete software projects with their source code and setup steps, and build new ones to order.",
};

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="container-page py-16 sm:py-24">
        <h1
          id="about-title"
          className="max-w-4xl text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance"
        >
          Why TechMatters exists
        </h1>
        <div className="mt-8 max-w-2xl space-y-5 text-lg leading-8 text-pretty text-muted-foreground">
          <p>
            A repository link assumes you already know Git, which folder to open, which commands to run and which settings are
            missing. Many people who would learn from a project never get past that point.
          </p>
          <p>
            TechMatters puts the project first. You see what it does and what it looks like, then choose how to get the code,
            with the setup steps written out. If the project you need does not exist yet, we build it.
          </p>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/projects">Explore Projects</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Request a service</Link>
          </Button>
        </div>
      </section>
      <Founders />
    </>
  );
}
