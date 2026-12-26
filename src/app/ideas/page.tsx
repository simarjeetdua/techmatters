import type { Metadata } from "next";
import { IdeaCallout } from "@/components/ideas/idea-callout";
import { IdeaCard } from "@/components/ideas/idea-card";
import { IDEA_CATEGORIES } from "@/lib/catalog";
import { ideaCategoryLabels } from "@/lib/labels";
import { getProjectIdeas } from "@/server/services/ideas";

export const metadata: Metadata = {
  title: "Full-stack project ideas for every level",
  description:
    "Project ideas for beginner to advanced developers, with suggested technologies, key features and what you will learn from each.",
};

export default async function IdeasPage() {
  const ideas = await getProjectIdeas();
  const groups = IDEA_CATEGORIES.map((category) => ({
    category,
    ideas: ideas.filter((idea) => idea.category === category),
  })).filter((group) => group.ideas.length > 0);

  return (
    <div className="container-page py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Project ideas</h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-pretty text-muted-foreground">
        Something to build at every level, with the features to include and what you would learn along the way.
      </p>
      <nav aria-label="Idea categories" className="mt-8">
        <ul className="flex flex-wrap gap-2">
          {groups.map(({ category }) => (
            <li key={category} className="flex">
              <a
                href={`#${category}`}
                className="flex min-h-10 items-center rounded-lg border px-4 text-sm text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
              >
                {ideaCategoryLabels[category]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((group) => (
        <section key={group.category} aria-labelledby={group.category} className="mt-16">
          <h2 id={group.category} className="text-2xl font-semibold tracking-tight">
            {ideaCategoryLabels[group.category]}
          </h2>
          <ul className="mt-6 grid gap-5 lg:grid-cols-2">
            {group.ideas.map((idea) => (
              <li key={idea.slug}>
                <IdeaCard idea={idea} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <IdeaCallout />
    </div>
  );
}
