import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectOverview } from "@/components/projects/project-overview";
import { priceLabel, technologyLabel } from "@/lib/labels";
import { site, siteUrl } from "@/lib/site";
import { getProjectDetails, getPublishedProjects } from "@/server/services/projects";
import type { ProjectDetails } from "@/types/project";

/** The whole page must stay static. An address that is not a project then gets a real 404, not a page that fills in later. */
export const ensureStatic = "navigation";

/** Published projects are built ahead of time, so search engines and visitors get the whole page at once. */
export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  // Next needs at least one address to check the page with. This one is never a project, so it is a 404.
  return projects.length > 0 ? projects.map(({ slug }) => ({ slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProjectDetails((await params).slug);
  if (!project) return { title: "Project not found", robots: { index: false } };

  const stack = project.technologies.slice(0, 3).map(technologyLabel).join(", ");
  const price = project.priceInr ? ` Full source code for ${priceLabel(project.priceInr)}.` : "";
  return {
    title: `${project.title}: ${stack} project with source code`,
    description: `${project.shortDescription}${price}`,
    // Pages without a screenshot keep the site's own link preview image.
    ...(project.thumbnail && {
      openGraph: {
        type: "website",
        siteName: site.name,
        locale: "en_IN",
        url: "./",
        images: [project.thumbnail],
      },
    }),
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = await getProjectDetails((await params).slug);
  if (!project) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(project)).replace(/</g, "\\u003c") }}
      />
      <ProjectOverview project={project} />
    </>
  );
}

/** Tells search engines what the project is and, when it is for sale, its price. */
function structuredData(project: ProjectDetails) {
  const url = new URL(`/projects/${project.slug}`, siteUrl).href;
  const shared = {
    "@context": "https://schema.org",
    name: project.title,
    description: project.shortDescription,
    url,
    ...(project.screenshots.length > 0 && { image: project.screenshots.map((shot) => new URL(shot.url, siteUrl).href) }),
  };
  if (!project.priceInr)
    return { ...shared, "@type": "SoftwareSourceCode", author: { "@type": "Person", name: site.author } };
  return {
    ...shared,
    "@type": "Product",
    category: "Software source code",
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url,
      price: project.priceInr,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      seller: { "@type": "Person", name: site.author },
    },
  };
}
