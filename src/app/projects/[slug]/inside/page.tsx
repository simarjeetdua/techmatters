import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectInside } from "@/components/projects/project-inside";
import { Skeleton } from "@/components/ui/skeleton";
import { requireUser } from "@/server/auth";
import { getProjectDetails } from "@/server/services/projects";

export const metadata: Metadata = { title: "Inside the project", robots: { index: false } };

export default function Page({ params }: PageProps<"/projects/[slug]/inside">) {
  return (
    <Suspense
      fallback={
        <div aria-hidden="true" className="container-page space-y-6 py-14 sm:py-20">
          <Skeleton className="h-12 w-72 max-w-full" />
          <Skeleton className="h-6 w-full max-w-xl" />
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      }
    >
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  await requireUser();
  const project = await getProjectDetails((await params).slug);
  if (!project) notFound();
  return <ProjectInside project={project} />;
}
