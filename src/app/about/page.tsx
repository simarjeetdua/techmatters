import type { Metadata } from "next";
import Link from "next/link";
import { DeveloperProfile } from "@/components/about/developer-profile";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Simarjeet Singh Dua",
  description:
    "Simarjeet Singh Dua is a full-stack developer working across backend engineering, cloud and AI, and the creator of TechMatters.",
};

export default function AboutPage() {
  return (
    <>
      <DeveloperProfile as="h1" />
      <section aria-labelledby="about-techmatters" className="border-t">
        <div className="container-page grid gap-6 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 id="about-techmatters" className="text-3xl font-semibold tracking-tight">
            Why TechMatters exists
          </h2>
          <div className="max-w-2xl space-y-5 leading-8 text-muted-foreground">
            <p>
              A repository link assumes you already know Git, which folder to open, which commands to run and which
              settings are missing. Many people who would learn from a project never get past that point.
            </p>
            <p>
              TechMatters puts the project first. You see what it does and what it looks like, then choose how to get the
              code, with the setup steps written out.
            </p>
            <Button asChild size="lg" className="mt-2">
              <Link href="/projects">Explore Projects</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
