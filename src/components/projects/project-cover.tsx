import Image from "next/image";
import type { ProjectSummary } from "@/types/project";

const coverSizes = "(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw";

/** Shows a real screenshot, or the project's folder name when none exists yet. */
export function ProjectCover({ project }: { project: Pick<ProjectSummary, "slug" | "thumbnail"> }) {
  return (
    <div className="relative aspect-16/10 overflow-hidden border-b bg-background">
      {project.thumbnail ? (
        <Image
          src={project.thumbnail.url}
          alt={project.thumbnail.alt}
          fill
          sizes={coverSizes}
          className="object-cover object-top transition-transform duration-500 ease-out-soft group-hover/card:scale-[1.03]"
        />
      ) : (
        <div aria-hidden="true" className="backdrop-grid flex size-full items-end p-5 font-mono text-sm">
          <span className="truncate text-muted-foreground transition-colors duration-300 group-hover/card:text-foreground">
            <span className="text-primary">~/</span>
            {project.slug}
          </span>
        </div>
      )}
    </div>
  );
}
