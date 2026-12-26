import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/admin-page";
import { Overview } from "@/components/admin/overview";
import { requireAdmin } from "@/server/auth";
import { findOwnerSummary } from "@/server/services/admin";

// The title says nothing about its content, because it is sent before the owner check runs.
export const metadata: Metadata = { title: "Manage", robots: { index: false } };

export default function AdminOverviewPage() {
  return (
    <AdminPage>
      <Content />
    </AdminPage>
  );
}

async function Content() {
  await requireAdmin();
  return <Overview summary={await findOwnerSummary()} />;
}
