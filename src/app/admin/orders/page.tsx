import type { Metadata } from "next";
import { AdminHeading, AdminPage } from "@/components/admin/admin-page";
import { OwnerOrders } from "@/components/orders/owner-orders";
import { UpiSetupNotice } from "@/components/orders/upi-setup-notice";
import { requireAdmin } from "@/server/auth";
import { findOrdersForOwner, paymentDetails } from "@/server/services/orders";

export const metadata: Metadata = { title: "Manage", robots: { index: false } };

export default function AdminOrdersPage() {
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
      <AdminHeading title="Orders">
        Before you confirm, find the exact amount and UPI reference in your own bank or UPI app. A number or screenshot from the
        buyer is not proof.
      </AdminHeading>
      {!paymentDetails() && <UpiSetupNotice />}
      <OwnerOrders orders={await findOrdersForOwner()} />
    </>
  );
}
