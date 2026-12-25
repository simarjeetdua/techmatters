import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ProjectCard, ProjectCardSkeleton } from "@/components/projects/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { seedProjects } from "../../../scripts/seed-projects";

export const metadata: Metadata = { title: "Design system", robots: { index: false } };

/** Component preview. "page.dev.tsx" files are left out of normal production builds. */
export default function DesignPage() {
  return (
    <div className="container-page space-y-20 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Design system</h1>
      <section aria-labelledby="buttons" className="space-y-5">
        <h2 id="buttons" className="text-xl font-semibold">
          Buttons and badges
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg">Large primary</Button>
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Delete</Button>
          <Button disabled>Disabled</Button>
          <Badge>Featured</Badge>
          <Badge variant="outline">MongoDB</Badge>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Before you continue</DialogTitle>
              <DialogDescription>VS Code is recommended for the easiest development experience.</DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      </section>
      <section aria-labelledby="cards" className="space-y-5">
        <h2 id="cards" className="text-xl font-semibold">
          Project cards
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {seedProjects
            .filter((project) => project.published)
            .map((project, index) => (
              <Reveal key={project.slug} index={index}>
                <ProjectCard
                  href="/projects"
                  project={{
                    slug: project.slug,
                    title: project.title,
                    shortDescription: project.shortDescription,
                    category: project.category,
                    difficulty: project.difficulty,
                    technologies: project.technologies,
                    priceInr: project.priceInr,
                    liveUrl: project.liveUrl,
                    thumbnail: project.screenshots?.[0],
                    apiPreview: project.apiEndpoints?.slice(0, 4),
                  }}
                />
              </Reveal>
            ))}
          <ProjectCardSkeleton />
        </div>
      </section>
    </div>
  );
}
