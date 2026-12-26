import type { Metadata } from "next";
import { AdminHeading, AdminPage } from "@/components/admin/admin-page";
import { Messages } from "@/components/admin/messages";
import { requireAdmin } from "@/server/auth";
import { findMessages } from "@/server/services/admin";

export const metadata: Metadata = { title: "Manage", robots: { index: false } };

export default function AdminMessagesPage() {
  return (
    <AdminPage>
      <Content />
    </AdminPage>
  );
}

async function Content() {
  await requireAdmin();
  return (
    <>
      <AdminHeading title="Messages">Everything sent through the contact form, including anything email missed.</AdminHeading>
      <Messages messages={await findMessages()} />
    </>
  );
}
