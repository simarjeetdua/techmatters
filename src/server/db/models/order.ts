import "server-only";
import { model, models, Schema, type Model, type Types } from "mongoose";
import { ORDER_EVENTS, ORDER_STATUSES } from "@/lib/catalog";
import type { OrderEvent } from "@/types/order";

export interface OrderRecord {
  _id: Types.ObjectId;
  /** Shown to the buyer and used in the page address. Random, so it cannot be guessed. */
  reference: string;
  clerkId: string;
  slug: string;
  /** Title and price are copied, so later edits to the project never change an existing order. */
  title: string;
  priceInr: number;
  name: string;
  email: string;
  note: string;
  status: (typeof ORDER_STATUSES)[number];
  /** The 12-digit number the buyer's UPI app shows after paying. */
  utr?: string;
  /** The owner looked and did not find the last payment the buyer reported. */
  paymentNotFound: boolean;
  /** How to get the source code. Written by the owner when confirming the payment. */
  delivery?: string;
  buyerEmailed: boolean;
  /** Everything after the order was placed, which createdAt records. */
  history: OrderEvent[];
  createdAt: Date;
}

const orderSchema = new Schema<OrderRecord>(
  {
    reference: { type: String, required: true },
    clerkId: { type: String, required: true },
    slug: { type: String, required: true },
    title: { type: String, required: true },
    priceInr: { type: Number, required: true },
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 254 },
    note: { type: String, default: "", maxlength: 2000 },
    status: { type: String, enum: ORDER_STATUSES, default: "awaiting-payment" },
    utr: String,
    paymentNotFound: { type: Boolean, default: false },
    delivery: { type: String, maxlength: 1000 },
    buyerEmailed: { type: Boolean, default: false },
    history: { type: [{ _id: false, event: { type: String, enum: ORDER_EVENTS }, at: Date }], default: [] },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

orderSchema.index({ reference: 1 }, { unique: true });
orderSchema.index({ clerkId: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });
// One payment can only ever pay for one order.
orderSchema.index({ utr: 1 }, { unique: true, partialFilterExpression: { utr: { $type: "string" } } });

export const Order = (models.Order as Model<OrderRecord>) ?? model<OrderRecord>("Order", orderSchema);
