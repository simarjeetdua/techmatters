import { Badge } from "@/components/ui/badge";
import { difficultyLabels, technologyLabel } from "@/lib/labels";
import type { IdeaSummary } from "@/types/project";

export function IdeaCard({ idea }: { idea: IdeaSummary }) {
  return (
    <article className="flex h-full flex-col rounded-xl border bg-card p-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight">{idea.title}</h3>
        <span className="shrink-0 pt-1 text-sm text-muted-foreground">{difficultyLabels[idea.difficulty]}</span>
      </div>
      <p className="mt-2 leading-7 text-pretty text-muted-foreground">{idea.description}</p>
      <div className="mt-6 grid gap-6 text-sm leading-6 sm:grid-cols-2">
        <IdeaList title="Key features" items={idea.features} />
        <IdeaList title="What you learn" items={idea.learningOutcomes} />
      </div>
      <ul aria-label="Suggested technologies" className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {idea.technologies.map((technology) => (
          <li key={technology} className="flex">
            <Badge variant="outline">{technologyLabel(technology)}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}

function IdeaList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-medium">{title}</h4>
      <ul className="mt-1.5 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
