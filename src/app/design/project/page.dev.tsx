import { notFound } from "next/navigation";
import { ProjectDetailsView } from "@/components/projects/project-details";
import { getProjectDetails } from "@/server/services/projects";

/** Shows the signed-in project page without an account. Left out of normal production builds. */
export default async function ProjectDetailsPreview() {
  const project = await getProjectDetails("prepflow");
  if (!project) notFound();
  return <ProjectDetailsView project={project} />;
}
