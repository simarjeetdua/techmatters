"use server";

import { auth } from "@clerk/nextjs/server";
import { refresh } from "next/cache";
import { orderReferenceSchema, utrSchema } from "@/lib/validation/purchase";
import { completeOrder, reportPayment } from "@/server/services/orders";

export interface PaymentState {
  error?: string;
  value?: string;
}

const problems = {
  used: "That UPI reference was already used for an order.",
  "rate-limited": "Too many tries for now. Try again in an hour.",
  unavailable: "This order is not waiting for a payment.",
};

export async function submitPayment(reference: string, _previous: PaymentState, form: FormData): Promise<PaymentState> {
  const entered = form.get("utr");
  const value = typeof entered === "string" ? entered.slice(0, 40) : "";
  try {
    const { userId } = await auth();
    if (!userId) return { error: "You are signed out. Sign in again to send this.", value };
    const utr = utrSchema.safeParse(value);
    if (!utr.success) return { error: utr.error.issues[0]?.message, value };
    if (!orderReferenceSchema.safeParse(reference).success) return { error: problems.unavailable, value };
    const outcome = await reportPayment(reference, userId, utr.data);
    if (outcome !== "saved") return { error: problems[outcome], value };
  } catch (error) {
    console.error(`Payment report failed: ${error instanceof Error ? error.name : "unknown error"}.`);
    return { error: "That was not saved. Try again.", value };
  }
  refresh();
  return {};
}

export async function confirmReceipt(reference: string): Promise<PaymentState> {
  try {
    const { userId } = await auth();
    if (!userId) return { error: "You are signed out. Sign in again to do this." };
    const known = orderReferenceSchema.safeParse(reference).success;
    if (!known || !(await completeOrder(reference, userId))) return { error: "This order cannot be completed now." };
  } catch (error) {
    console.error(`Order completion failed: ${error instanceof Error ? error.name : "unknown error"}.`);
    return { error: "That was not saved. Try again." };
  }
  refresh();
  return {};
}
