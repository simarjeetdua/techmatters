import type { OrderView } from "@/types/order";

export const paid: OrderView = {
  reference: "TM-EXAMPLE4",
  slug: "prepflow",
  title: "PrepFlow",
  priceInr: 5000,
  email: "buyer@example.com",
  status: "paid",
  utr: "123456789012",
  paymentNotFound: false,
  delivery: "Download it here: https://example.com/prepflow.zip",
  buyerEmailed: false,
  createdAt: new Date("2026-12-25T10:00:00Z"),
  history: [
    { event: "placed", at: new Date("2026-12-25T10:00:00Z") },
    { event: "payment-sent", at: new Date("2026-12-25T10:05:00Z") },
    { event: "payment-confirmed", at: new Date("2026-12-25T11:00:00Z") },
  ],
};
