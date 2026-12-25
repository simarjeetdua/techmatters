import { OrderPage } from "@/components/orders/order-page";
import { OwnerOrders } from "@/components/orders/owner-orders";
import type { OwnerOrderView } from "@/types/order";

const base: OwnerOrderView = {
  reference: "TM-EXAMPLE2",
  slug: "prepflow",
  title: "PrepFlow",
  priceInr: 5000,
  name: "Example Buyer",
  email: "buyer@example.com",
  note: "Is a short call possible after I buy it?",
  status: "awaiting-payment",
  paymentNotFound: true,
  buyerEmailed: true,
  createdAt: new Date("2026-12-25T10:00:00Z"),
  history: [
    { event: "placed", at: new Date("2026-12-25T10:00:00Z") },
    { event: "payment-sent", at: new Date("2026-12-25T10:05:00Z") },
    { event: "payment-not-found", at: new Date("2026-12-25T11:00:00Z") },
  ],
};
const checking: OwnerOrderView = { ...base, reference: "TM-EXAMPLE3", status: "checking", paymentNotFound: false, utr: "123456789012" };
const paid: OwnerOrderView = { ...checking, reference: "TM-EXAMPLE4", status: "paid", delivery: "Download it here: https://example.com/prepflow.zip" };

/** Every state of an order with sample data and an invalid UPI ID, so nobody can pay by mistake. Development only. */
export default function OrderPreview() {
  return (
    <>
      <OrderPage order={base} payment={{ upiId: "example@invalid", payee: "Example Name" }} />
      <div className="container-page">
        <OwnerOrders orders={[checking, base, paid]} />
      </div>
    </>
  );
}
