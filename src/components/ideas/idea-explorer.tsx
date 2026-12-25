"use client";

import { Tabs } from "radix-ui";
import { IDEA_CATEGORIES } from "@/lib/catalog";
import { ideaCategoryLabels } from "@/lib/labels";
import type { IdeaSummary } from "@/types/project";
import { IdeaCard } from "./idea-card";

export function IdeaExplorer({ ideas }: { ideas: IdeaSummary[] }) {
  const categories = IDEA_CATEGORIES.filter((category) => ideas.some((idea) => idea.category === category));

  return (
    <Tabs.Root defaultValue={categories[0]}>
      <Tabs.List aria-label="Idea categories" className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Tabs.Trigger
            key={category}
            value={category}
            className="min-h-10 rounded-lg border px-4 text-sm text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground data-[state=active]:border-primary data-[state=active]:bg-primary/10 data-[state=active]:text-foreground"
          >
            {ideaCategoryLabels[category]}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {categories.map((category) => (
        <Tabs.Content key={category} value={category} className="mt-6 grid gap-5 lg:grid-cols-2">
          {ideas
            .filter((idea) => idea.category === category)
            .slice(0, 2)
            .map((idea, index) => (
              <div key={idea.slug} className="animate-rise" style={{ animationDelay: `${index * 80}ms` }}>
                <IdeaCard idea={idea} />
              </div>
            ))}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
