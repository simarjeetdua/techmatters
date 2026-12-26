import type { Metadata } from "next";
import { AdminHeading, AdminPage } from "@/components/admin/admin-page";
import { ListingForm } from "@/components/admin/listing-form";
import { requireAdmin } from "@/server/auth";
import { findListings } from "@/server/services/admin";

export const metadata: Metadata = { title: "Manage", robots: { index: false } };

export default function AdminProjectsPage() {
  return (
    <AdminPage>
      <Content />
    </AdminPage>
  );
}

async function Content() {
  await requireAdmin();
  const projects = await findListings();
  return (
    <>
      <AdminHeading title="Projects">
        Change a price, hide a project or feature it on the homepage. Orders already placed keep their price.
      </AdminHeading>
      <div className="mt-10 divide-y border-y">
        {projects.map((project) => (
          <ListingForm key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
