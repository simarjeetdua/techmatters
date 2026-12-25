import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectDetailsView } from "@/components/projects/project-details";
import { Skeleton } from "@/components/ui/skeleton";
import { requireUser } from "@/server/auth";
import { getProjectDetails } from "@/server/services/projects";

export const metadata: Metadata = { title: "Project details", robots: { index: false } };

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense
      fallback={
        <div aria-hidden="true" className="container-page space-y-6 py-16 sm:py-24">
          <Skeleton className="h-12 w-72 max-w-full" />
          <Skeleton className="h-6 w-full max-w-xl" />
          <Skeleton className="aspect-video w-full rounded-xl" />
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  await requireUser();
  const { slug } = await params;
  const project = await getProjectDetails(slug);
  if (!project) notFound();
  return <ProjectDetailsView project={project} />;
}
