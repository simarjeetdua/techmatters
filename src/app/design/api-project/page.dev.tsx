import { notFound } from "next/navigation";
import { ProjectDetailsView } from "@/components/projects/project-details";
import { getProjectDetails } from "@/server/services/projects";

/** The project page for an API, which opens with routes instead of screenshots. Development only. */
export default async function ApiProjectPreview() {
  const project = await getProjectDetails("student-auth-system");
  if (!project) notFound();
  return <ProjectDetailsView project={project} />;
}
