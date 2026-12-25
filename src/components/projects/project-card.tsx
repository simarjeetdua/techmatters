import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { categoryLabels, difficultyLabels, priceLabel, technologyLabel } from "@/lib/labels";
import { cn } from "@/lib/utils";
import type { ProjectSummary } from "@/types/project";
import { ProjectCover } from "./project-cover";

const VISIBLE_TECHNOLOGIES = 4;
const cardStyle = "flex h-full flex-col overflow-hidden rounded-xl border bg-card";

interface ProjectCardProps {
  project: ProjectSummary;
  /** Makes the whole card a link. */
  href?: string;
  /** Extra controls, such as the launch button. */
  actions?: React.ReactNode;
}

export function ProjectCard({ project, href, actions }: ProjectCardProps) {
  const hiddenCount = project.technologies.length - VISIBLE_TECHNOLOGIES;

  return (
    <article
      className={cn(
        cardStyle,
        "group/card relative transition-colors duration-300 focus-within:border-foreground/25 hover:border-foreground/25",
      )}
    >
      <ProjectCover project={project} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>
            {categoryLabels[project.category]}, {difficultyLabels[project.difficulty].toLowerCase()}
          </span>
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-live" />
              Live demo
            </span>
          )}
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight">
          {href ? (
            // Stretched over the card, so all of it is clickable with a single tab stop.
            <Link href={href} className="after:absolute after:inset-0 after:rounded-xl">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
          </h3>
          {project.priceInr && <p className="font-medium text-primary tabular-nums">{priceLabel(project.priceInr)}</p>}
        </div>
        <p className="mt-2 text-sm leading-6 text-pretty text-muted-foreground">{project.shortDescription}</p>
        <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.technologies.slice(0, VISIBLE_TECHNOLOGIES).map((technology) => (
            <li key={technology} className="flex">
              <Badge variant="outline">{technologyLabel(technology)}</Badge>
            </li>
          ))}
          {hiddenCount > 0 && (
            <li className="flex">
              <Badge variant="ghost" className="text-muted-foreground">
                +{hiddenCount} more
              </Badge>
            </li>
          )}
        </ul>
        {actions && <div className="relative z-10 mt-5 flex flex-wrap gap-2">{actions}</div>}
      </div>
    </article>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div aria-hidden="true" className={cardStyle}>
      <Skeleton className="aspect-16/10 rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-4 w-2/5" />
        <Skeleton className="h-6 w-3/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-5 w-3/4" />
      </div>
    </div>
  );
}
