import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { OrderList } from "@/components/orders/order-list";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isOwner, requireUser } from "@/server/auth";
import { findOrders } from "@/server/services/orders";

export const metadata: Metadata = { title: "Your orders", robots: { index: false } };

export default function OrdersPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Your orders</h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">Track each payment and get your code here.</p>
      <Suspense fallback={<Skeleton className="mt-10 h-40 w-full rounded-xl" />}>
        <Orders />
      </Suspense>
    </div>
  );
}

async function Orders() {
  const { userId } = await requireUser();
  // The database driver reads the clock, which Next allows only after this.
  await io();
  const [orders, owner] = await Promise.all([findOrders(userId), isOwner()]);
  return (
    <>
      {owner && (
        <Button asChild variant="outline" className="mt-6">
          <Link href="/admin/orders">Check buyers&apos; payments</Link>
        </Button>
      )}
      <OrderList orders={orders} />
    </>
  );
}
