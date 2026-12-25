import { OrderList } from "@/components/orders/order-list";
import { paid } from "../sample";

const unpaid = {
  status: "awaiting-payment",
  utr: undefined,
  delivery: undefined,
  history: paid.history.slice(0, 1),
} as const;

/** The buyer's order list in every state, with sample data. Development only. */
export default function PaidOrderPreview() {
  return (
    <div className="container-page pt-14">
      <h1 className="text-4xl font-semibold tracking-tight">Order previews</h1>
      <OrderList
        orders={[
          { ...paid, ...unpaid, reference: "TM-EXAMPLE2" },
          { ...paid, status: "checking", reference: "TM-EXAMPLE3", history: paid.history.slice(0, 2) },
          paid,
          { ...paid, status: "completed", reference: "TM-EXAMPLE5" },
        ]}
      />
    </div>
  );
}
