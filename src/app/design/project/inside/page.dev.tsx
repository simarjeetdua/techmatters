import { notFound } from "next/navigation";
import { ProjectInside } from "@/components/projects/project-inside";
import { getProjectDetails } from "@/server/services/projects";

/** The signed-in project page, without an account. Left out of normal production builds. */
export default async function Preview() {
  const project = await getProjectDetails("prepflow");
  if (!project) notFound();
  return <ProjectInside project={project} />;
}
