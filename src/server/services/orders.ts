import "server-only";
import { randomInt } from "node:crypto";
import { getServerEnv } from "@/lib/env/server";
import { priceLabel } from "@/lib/labels";
import type { PurchaseInput } from "@/lib/validation/purchase";
import { connectToDatabase } from "@/server/db/connection";
import { Order } from "@/server/db/models";
import type { OrderRecord } from "@/server/db/models/order";
import type { OrderEvent, OrderView, OwnerOrderView } from "@/types/order";
import { ownerEmail, sendEmail, type EmailSender } from "./email";
import { findProjectForSale } from "./projects";
import { withinHourlyLimit } from "./rate-limit";

// No 0, 1, I or O, which are easy to misread.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newReference = () => `TM-${Array.from({ length: 8 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("")}`;

const pageLink = (path: string) => `${getServerEnv().NEXT_PUBLIC_SITE_URL}${path}`;

function toView(order: OrderRecord): OrderView {
  return {
    reference: order.reference,
    slug: order.slug,
    title: order.title,
    priceInr: order.priceInr,
    email: order.email,
    status: order.status,
    ...(order.utr && { utr: order.utr }),
    paymentNotFound: order.paymentNotFound,
    ...(order.delivery && { delivery: order.delivery }),
    buyerEmailed: order.buyerEmailed,
    createdAt: order.createdAt,
    history: [{ event: "placed", at: order.createdAt }, ...(order.history ?? []).map(({ event, at }) => ({ event, at }))],
  };
}

const record = (event: OrderEvent["event"]) => ({ $push: { history: { event, at: new Date() } } });

/**
 * Buyer emails never repeat the buyer's name or note. The address is typed in, so it could belong to
 * someone else, and their text must not become a way to send strangers a message.
 */
async function emailBuyer(order: OrderRecord, subject: string, lines: string[], send: EmailSender) {
  const buyerEmailed = await send({
    to: order.email,
    replyTo: ownerEmail(),
    subject: `${subject} (${order.reference})`,
    text: ["Hello,", ...lines, `Your order: ${pageLink(`/orders/${order.reference}`)}`, "Simarjeet Singh Dua\nTechMatters"].join("\n\n"),
  });
  await Order.updateOne({ _id: order._id }, { buyerEmailed });
}

async function emailOwner(order: OrderRecord, subject: string, lines: string[], send: EmailSender) {
  const to = ownerEmail();
  if (!to) return;
  await send({
    to,
    replyTo: order.email,
    subject: `[TechMatters] ${subject}: ${order.title}, ${priceLabel(order.priceInr)} (${order.reference})`,
    text: [`${order.name} <${order.email}>`, ...lines, `All orders: ${pageLink("/admin/orders")}`].join("\n\n"),
  });
}

export type CreateOrderResult = { status: "created"; reference: string } | { status: "rate-limited" | "not-for-sale" };

export async function createOrder(
  { slug, name, email, note }: PurchaseInput,
  clerkId: string,
  send: EmailSender = sendEmail,
): Promise<CreateOrderResult> {
  const project = await findProjectForSale(slug);
  if (!project) return { status: "not-for-sale" };

  // Pressing the button again returns to the same unpaid order instead of making another.
  const open = await Order.findOne({ clerkId, slug, email, status: "awaiting-payment", priceInr: project.priceInr }).lean();
  if (open) return { status: "created", reference: open.reference };

  if (!(await withinHourlyLimit(`order:${clerkId}`, 5))) return { status: "rate-limited" };
  if (!(await withinHourlyLimit("order:everyone", 40))) return { status: "rate-limited" };

  const created = await Order.create({ reference: newReference(), clerkId, slug, ...project, name, email, note });
  const order = created.toObject();
  const price = priceLabel(order.priceInr);
  await Promise.all([
    emailBuyer(
      order,
      `Your TechMatters order: ${order.title}`,
      [
        `Thank you for your order of ${order.title} for ${price}.`,
        getServerEnv().UPI_ID
          ? "To pay, open your order below and scan its QR code with any UPI app, such as PhonePe, Google Pay or Paytm. Then enter the 12-digit UPI reference on the same page."
          : "Payment is not open yet. The QR code will appear on your order page below, and your order stays saved until then.",
        "The source code is sent after the payment is confirmed. If you did not place this order, you can ignore this email.",
      ],
      send,
    ),
    emailOwner(order, "New order", [order.note || "No note.", "Not paid yet."], send),
  ]);
  return { status: "created", reference: order.reference };
}

/** Records what the buyer says they paid. It proves nothing: only the owner can mark an order as paid. */
export async function reportPayment(
  reference: string,
  clerkId: string,
  utr: string,
  send: EmailSender = sendEmail,
): Promise<"saved" | "used" | "rate-limited" | "unavailable"> {
  await connectToDatabase();
  if (!(await withinHourlyLimit(`utr:${clerkId}`, 10))) return "rate-limited";
  let order: OrderRecord | null;
  try {
    order = await Order.findOneAndUpdate(
      { reference, clerkId, status: "awaiting-payment" },
      { $set: { utr, status: "checking", paymentNotFound: false }, ...record("payment-sent") },
      { returnDocument: "after" },
    ).lean<OrderRecord>();
  } catch (error) {
    if ((error as { code?: number }).code === 11000) return "used";
    throw error;
  }
  if (!order) return "unavailable";
  const price = priceLabel(order.priceInr);
  await Promise.all([
    emailBuyer(
      order,
      `We are checking your payment for ${order.title}`,
      [`You reported a UPI payment of ${price} with reference ${utr}.`, "You will get another email once it is confirmed."],
      send,
    ),
    emailOwner(
      order,
      "Check a payment",
      [`UPI reference ${utr}.`, `Look for ${price} in your bank or UPI app before you confirm it. This email is not proof of payment.`],
      send,
    ),
  ]);
  return "saved";
}

export async function confirmPayment(reference: string, delivery: string, send: EmailSender = sendEmail): Promise<boolean> {
  await connectToDatabase();
  const order = await Order.findOneAndUpdate(
    { reference, status: { $in: ["awaiting-payment", "checking"] } },
    { $set: { status: "paid", delivery, paymentNotFound: false }, ...record("payment-confirmed") },
    { returnDocument: "after" },
  ).lean<OrderRecord>();
  if (!order) return false;
  await emailBuyer(
    order,
    `Payment received for ${order.title}`,
    [`Your payment of ${priceLabel(order.priceInr)} is confirmed. Thank you.`, `How to get the source code:\n${delivery}`, "Once it works for you, mark the order as completed on its page."],
    send,
  );
  return true;
}

export async function rejectPayment(reference: string, send: EmailSender = sendEmail): Promise<boolean> {
  await connectToDatabase();
  // Removing the number lets the real payer use it.
  const order = await Order.findOneAndUpdate(
    { reference, status: "checking" },
    { $set: { status: "awaiting-payment", paymentNotFound: true }, $unset: { utr: 1 }, ...record("payment-not-found") },
    { returnDocument: "after" },
  ).lean<OrderRecord>();
  if (!order) return false;
  await emailBuyer(
    order,
    `We could not find your payment for ${order.title}`,
    ["No payment matched the UPI reference you entered. Check the 12-digit number and enter it again, or reply to this email."],
    send,
  );
  return true;
}

/** The buyer says the code arrived, which closes the order. */
export async function completeOrder(reference: string, clerkId: string, send: EmailSender = sendEmail): Promise<boolean> {
  await connectToDatabase();
  const order = await Order.findOneAndUpdate(
    { reference, clerkId, status: "paid" },
    { $set: { status: "completed" }, ...record("completed") },
    { returnDocument: "after" },
  ).lean<OrderRecord>();
  if (!order) return false;
  await emailOwner(order, "Order completed", ["The buyer confirmed that they received the source code."], send);
  return true;
}

/** Another person's order looks exactly like one that does not exist. */
export async function findOrder(reference: string, clerkId: string): Promise<OrderView | null> {
  await connectToDatabase();
  const order = await Order.findOne({ reference, clerkId }).lean<OrderRecord>();
  return order && toView(order);
}

export async function findOrders(clerkId: string): Promise<OrderView[]> {
  await connectToDatabase();
  return (await Order.find({ clerkId }).sort({ createdAt: -1 }).limit(50).lean<OrderRecord[]>()).map(toView);
}

export async function findOrdersForOwner(): Promise<OwnerOrderView[]> {
  await connectToDatabase();
  const orders = await Order.find().sort({ createdAt: -1 }).limit(200).lean<OrderRecord[]>();
  const priority = { checking: 0, "awaiting-payment": 1, paid: 2, completed: 3 };
  return orders
    .map((order) => ({ ...toView(order), name: order.name, note: order.note }))
    .sort((a, b) => priority[a.status] - priority[b.status]);
}

export function paymentDetails(): { upiId: string; payee: string } | null {
  const { UPI_ID, UPI_NAME } = getServerEnv();
  return UPI_ID ? { upiId: UPI_ID, payee: UPI_NAME } : null;
}
