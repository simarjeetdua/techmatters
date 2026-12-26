import type { Metadata } from "next";
import { AdminHeading, AdminPage } from "@/components/admin/admin-page";
import { Team } from "@/components/admin/team";
import { isOwner, requireAdmin } from "@/server/auth";
import { findApprovedAdmins } from "@/server/services/admin-access";

export const metadata: Metadata = { title: "Admins", robots: { index: false } };

export default function AdminTeamPage() {
  return (
    <AdminPage>
      <Content />
    </AdminPage>
  );
}

async function Content() {
  await requireAdmin();
  const [owner, admins] = await Promise.all([isOwner(), findApprovedAdmins()]);
  return (
    <>
      <AdminHeading title="Admins">
        {owner
          ? "Only you can approve or remove admins. An admin can see orders and messages, and change projects."
          : "Only the owner can approve or remove admins."}
      </AdminHeading>
      <Team admins={admins} canManage={owner} />
    </>
  );
}
