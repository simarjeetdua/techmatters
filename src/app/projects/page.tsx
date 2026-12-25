import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProjectCard, ProjectCardSkeleton } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/server/auth";
import { getPublishedProjects } from "@/server/services/projects";

// Search engines cannot sign in, so there is nothing here for them to index.
export const metadata: Metadata = { title: "Explore Projects", robots: { index: false } };

const gridStyle = "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

/** Phase 5 adds search, filters and sorting. */
export default function ProjectsPage() {
  return (
    <div className="container-page py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Explore projects</h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-pretty text-muted-foreground">
        Open a project to see its screenshots, features and architecture.
      </p>
      <Suspense
        fallback={
          <div className={gridStyle}>
            {[0, 1, 2].map((key) => (
              <ProjectCardSkeleton key={key} />
            ))}
          </div>
        }
      >
        <ProjectGrid />
      </Suspense>
    </div>
  );
}

async function ProjectGrid() {
  await requireUser();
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
