import { OrderPage } from "@/components/orders/order-page";
import { paid } from "../sample";

/** What the owner sees on their own order before UPI is set up. Development only. */
export default function ClosedPaymentPreview() {
  const order = { ...paid, status: "awaiting-payment", utr: undefined, delivery: undefined, history: paid.history.slice(0, 1) } as const;
  return <OrderPage payment={null} order={{ ...order, history: [...order.history] }} owner />;
}
