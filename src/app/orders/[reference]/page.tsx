import type { Metadata } from "next";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OrderPage } from "@/components/orders/order-page";
import { Skeleton } from "@/components/ui/skeleton";
import { orderReferenceSchema } from "@/lib/validation/purchase";
import { isOwner, requireUser } from "@/server/auth";
import { findOrder, paymentDetails } from "@/server/services/orders";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

export default function OrderRoute({ params }: PageProps<"/orders/[reference]">) {
  return (
    <Suspense
      fallback={
        <div aria-hidden="true" className="container-page space-y-6 py-14 sm:py-20">
          <Skeleton className="h-5 w-64" />
          <Skeleton className="h-12 w-80 max-w-full" />
          <Skeleton className="h-80 w-full rounded-xl" />
        </div>
      }
    >
      <OrderContent params={params} />
    </Suspense>
  );
}

async function OrderContent({ params }: { params: Promise<{ reference: string }> }) {
  const { userId } = await requireUser();
  const { reference } = await params;
  if (!orderReferenceSchema.safeParse(reference).success) notFound();
  // The database driver reads the clock, which Next allows only after this.
  await io();
  const [order, owner] = await Promise.all([findOrder(reference, userId), isOwner()]);
  if (!order) notFound();
  return <OrderPage order={order} payment={paymentDetails()} owner={owner} />;
}
