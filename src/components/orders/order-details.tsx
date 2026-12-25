import { orderDate } from "@/lib/dates";
import { orderEventLabels, orderStatusLabels, priceLabel } from "@/lib/labels";
import type { OrderView } from "@/types/order";

export function OrderDetails({ order }: { order: OrderView }) {
  const facts = [
    ["Order number", order.reference],
    ["Project", order.title],
    ["Amount", priceLabel(order.priceInr)],
    ["Status", orderStatusLabels[order.status]],
    ["UPI reference", order.utr ?? "Not entered yet"],
    ["Updates go to", order.email],
  ];
  return (
    <div className="mt-16 grid gap-12 border-t pt-12 lg:grid-cols-2 lg:gap-20">
      <section aria-labelledby="order-history">
        <h2 id="order-history" className="text-xl font-medium">
          Order history
        </h2>
        <ol className="mt-6">
          {order.history.map(({ event, at }, index) => (
            <li key={`${event}-${index}`} className="relative border-l pb-7 pl-6 last:border-transparent last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[5px] size-2.5 rounded-full ${event === "payment-not-found" ? "bg-destructive" : "bg-primary"}`}
              />
              <p>{orderEventLabels[event]}</p>
              <time dateTime={at.toISOString()} className="mt-1 block text-sm text-muted-foreground">
                {orderDate(at)}
              </time>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="order-facts">
        <h2 id="order-facts" className="text-xl font-medium">
          Order details
        </h2>
        <dl className="mt-4 divide-y">
          {facts.map(([name, value]) => (
            <div key={name} className="flex justify-between gap-6 py-3.5">
              <dt className="shrink-0 text-muted-foreground">{name}</dt>
              <dd className="min-w-0 text-right break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
