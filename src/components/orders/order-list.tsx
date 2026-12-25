import Link from "next/link";
import { Button } from "@/components/ui/button";
import { orderDate } from "@/lib/dates";
import { orderEventLabels, priceLabel } from "@/lib/labels";
import type { OrderView } from "@/types/order";
import { OrderProgress } from "./order-progress";

const nextStep: Record<OrderView["status"], string> = {
  "awaiting-payment": "Open and pay",
  checking: "Track payment",
  paid: "Get your code",
  completed: "View order",
};

export function OrderList({ orders }: { orders: OrderView[] }) {
  if (orders.length === 0)
    return (
      <div className="mt-10">
        <p className="text-muted-foreground">You have not ordered a project yet.</p>
        <Button asChild variant="outline" className="mt-5">
          <Link href="/projects">Explore projects</Link>
        </Button>
      </div>
    );
  const groups = [
    { title: "In progress", orders: orders.filter((order) => order.status !== "completed") },
    { title: "Completed", orders: orders.filter((order) => order.status === "completed") },
  ].filter((group) => group.orders.length > 0);
  return groups.map((group) => (
    <section key={group.title} aria-label={group.title} className="mt-12">
      <h2 className="text-xl font-medium">
        {group.title} <span className="text-muted-foreground">({group.orders.length})</span>
      </h2>
      <ul className="mt-5 space-y-5">
        {group.orders.map((order) => {
          const latest = order.history.at(-1)!;
          return (
            <li key={order.reference} className="rounded-xl border bg-card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
                <div>
                  <h3 className="text-lg font-medium">
                    {order.title}, <span className="text-primary tabular-nums">{priceLabel(order.priceInr)}</span>
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    <span className="font-mono">{order.reference}</span>
                    <br />
                    {orderEventLabels[latest.event]}, {orderDate(latest.at)}
                  </p>
                </div>
                <Button asChild variant={order.status === "completed" || order.status === "checking" ? "outline" : "default"}>
                  <Link href={`/orders/${order.reference}`} aria-label={`${nextStep[order.status]}: ${order.title}, ${order.reference}`}>
                    {nextStep[order.status]}
                  </Link>
                </Button>
              </div>
              <OrderProgress status={order.status} className="mt-7" />
            </li>
          );
        })}
      </ul>
    </section>
  ));
}
