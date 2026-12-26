import { notFound } from "next/navigation";
import { ProjectPurchase } from "@/components/projects/project-purchase";
import { getProjectDetails } from "@/server/services/projects";

/** The signed-in order form, without an account. Left out of normal production builds. */
export default async function Preview() {
  const project = await getProjectDetails("prepflow");
  if (!project?.priceInr) notFound();
  return <ProjectPurchase project={project} priceInr={project.priceInr} />;
}
