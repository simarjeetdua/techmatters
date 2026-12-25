import { orderDate } from "@/lib/dates";
import { orderStatusLabels, priceLabel } from "@/lib/labels";
import type { OwnerOrderView } from "@/types/order";
import { DeliveryText } from "./delivery-text";
import { ReviewForm } from "./review-form";

export function OwnerOrders({ orders }: { orders: OwnerOrderView[] }) {
  if (orders.length === 0) return <p className="mt-10 text-muted-foreground">No orders yet.</p>;
  return (
    <ul className="mt-10 space-y-5">
      {orders.map((order) => (
        <li key={order.reference} className="rounded-xl border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="text-xl font-medium">
              {order.title}, <span className="text-primary tabular-nums">{priceLabel(order.priceInr)}</span>
            </h2>
            <p className={order.status === "checking" ? "text-primary" : "text-muted-foreground"}>
              {orderStatusLabels[order.status]}
            </p>
          </div>
          <p className="mt-2 text-sm leading-6 break-words text-muted-foreground">
            {order.name}, <a href={`mailto:${order.email}`} className="text-foreground underline underline-offset-4">{order.email}</a>
            <br />
            {order.reference}, {orderDate(order.createdAt)}
            {!order.buyerEmailed && ". The last email to this buyer was not sent."}
          </p>
          {order.note && <p className="mt-4 leading-7 break-words whitespace-pre-wrap">{order.note}</p>}
          {order.utr && (
            <p className="mt-4">
              UPI reference <span className="font-mono">{order.utr}</span>
            </p>
          )}
          {order.status === "paid" || order.status === "completed" ? (
            order.delivery && (
              <div className="mt-4 border-t pt-4">
                <DeliveryText text={order.delivery} />
              </div>
            )
          ) : (
            <ReviewForm order={{ reference: order.reference, status: order.status }} />
          )}
        </li>
      ))}
    </ul>
  );
}
