import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { getPublishedProjects } from "@/server/services/projects";

export const metadata: Metadata = {
  title: "Buy full-stack and AI projects with source code",
  description:
    "Compare complete React, Next.js, Node.js, MongoDB and AI projects. See the screens, features and price of each one, then buy the full source code by UPI.",
};

const gridStyle = "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

/** Phase 5 adds search, filters and sorting. */
export default function ProjectsPage() {
  return (
    <div className="container-page py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Explore projects</h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-pretty text-muted-foreground">
        Open a project to see its screens, features and price. You need an account only to buy.
      </p>
      {/* The cards use third-level headings. */}
      <h2 className="sr-only">All projects</h2>
      <ProjectGrid />
    </div>
  );
}

async function ProjectGrid() {
  const projects = await getPublishedProjects();
  if (projects.length === 0)
    return (
      <div className="mt-12 rounded-xl border p-8">
        <p>No projects are published yet.</p>
        <Button asChild variant="outline" className="mt-5">
          <Link href="/ideas">See project ideas</Link>
        </Button>
      </div>
    );
  return (
    <ul className={gridStyle}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} href={`/projects/${project.slug}`} />
        </li>
      ))}
    </ul>
  );
}
