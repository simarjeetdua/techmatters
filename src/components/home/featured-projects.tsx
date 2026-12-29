import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProjectSummary } from "@/types/project";
import { Section } from "./section";

export function FeaturedProjects({ projects }: { projects: ProjectSummary[] }) {
  if (projects.length === 0) return null;
  // Five or eight cards would leave a gap in rows of three, so the first row holds two wider ones.
  const wideStart = projects.length % 3 === 2 && projects.length > 2;
  return (
    <Section
      id="featured"
      title="Featured projects"
      description="See the screens, features and price of each one. You need a free account only to buy, or to see how a project is built."
      action={
        <Button asChild variant="outline">
          <Link href="/projects">See all projects</Link>
        </Button>
      }
    >
      <ul
        className={cn(
          "grid gap-5 sm:grid-cols-2",
          wideStart ? "lg:grid-cols-6" : projects.length !== 4 && "lg:grid-cols-3",
        )}
      >
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className={cn(
              wideStart && (index < 2 ? "lg:col-span-3" : "lg:col-span-2"),
              projects.length === 5 && "sm:last:col-span-2",
            )}
          >
            <Reveal index={index} className="h-full">
              {/* Phase 6 adds "Clone Project". */}
              <ProjectCard
                project={project}
                actions={
                  <>
                    <Button asChild variant="secondary">
                      <Link href={`/projects/${project.slug}`} aria-label={`View details of ${project.title}`}>
                        View details
                      </Link>
                    </Button>
                    {project.liveUrl && (
                      <Button asChild variant="ghost">
                        <ExternalLink href={project.liveUrl} aria-label={`${project.title} live demo (opens in a new tab)`}>
                          Live demo
                        </ExternalLink>
                      </Button>
                    )}
                  </>
                }
              />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
