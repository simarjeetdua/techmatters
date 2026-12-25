import Image from "next/image";
import type { ProjectSummary } from "@/types/project";
import { MethodName } from "./api-console";

const coverSizes = "(min-width: 1024px) 544px, (min-width: 640px) 50vw, 100vw";

/** Shows a real screenshot, an API's first routes, or the folder name when there is neither. */
export function ProjectCover({ project }: { project: Pick<ProjectSummary, "slug" | "thumbnail" | "apiPreview"> }) {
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
      ) : project.apiPreview ? (
        <ul aria-hidden="true" className="backdrop-grid flex size-full flex-col justify-center gap-2.5 p-5 sm:p-7">
          {project.apiPreview.map(({ method, path }) => (
            <li key={`${method} ${path}`} className="flex min-w-0 items-baseline">
              <MethodName method={method} />
              <span className="truncate font-mono text-sm">{path}</span>
            </li>
          ))}
        </ul>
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
