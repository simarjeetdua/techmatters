import type { ORDER_EVENTS, ORDER_STATUSES } from "@/lib/catalog";

export interface OrderEvent {
  event: (typeof ORDER_EVENTS)[number];
  at: Date;
}

export interface OrderView {
  reference: string;
  slug: string;
  title: string;
  priceInr: number;
  email: string;
  status: (typeof ORDER_STATUSES)[number];
  utr?: string;
  paymentNotFound: boolean;
  delivery?: string;
  buyerEmailed: boolean;
  createdAt: Date;
  /** Oldest first, starting with the order being placed. */
  history: OrderEvent[];
}

/** What the owner sees. Never sent to a buyer. */
export interface OwnerOrderView extends OrderView {
  name: string;
  note: string;
}
