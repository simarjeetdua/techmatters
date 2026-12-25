import type { Metadata } from "next";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OwnerOrders } from "@/components/orders/owner-orders";
import { UpiSetupNotice } from "@/components/orders/upi-setup-notice";
import { Skeleton } from "@/components/ui/skeleton";
import { isOwner, requireUser } from "@/server/auth";
import { findOrdersForOwner, paymentDetails } from "@/server/services/orders";

// The title says nothing about orders, because it is sent before the owner check runs.
export const metadata: Metadata = { title: "Manage", robots: { index: false } };

export default function AdminOrdersPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <Suspense fallback={<Skeleton className="h-40 w-full rounded-xl" />}>
        <AdminOrders />
      </Suspense>
    </div>
  );
}

async function AdminOrders() {
  await requireUser();
  // The database driver reads the clock, which Next allows only after this.
  await io();
  // Everyone else sees the same page as for an address that does not exist.
  if (!(await isOwner())) notFound();
  return (
    <>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Orders</h1>
      <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
        Before you confirm, find the exact amount and UPI reference in your own bank or UPI app. A number or screenshot from the
        buyer is not proof.
      </p>
      {!paymentDetails() && <UpiSetupNotice />}
      <OwnerOrders orders={await findOrdersForOwner()} />
    </>
  );
}
