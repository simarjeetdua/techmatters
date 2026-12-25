"use server";

import { refresh } from "next/cache";
import { deliverySchema, orderReferenceSchema } from "@/lib/validation/purchase";
import { isOwner } from "@/server/auth";
import { confirmPayment, rejectPayment } from "@/server/services/orders";

export interface ReviewState {
  error?: string;
  value?: string;
}

/** Server actions can be called without opening the page, so each one checks the owner itself. */
export async function reviewPayment(reference: string, _previous: ReviewState, form: FormData): Promise<ReviewState> {
  const entered = form.get("delivery");
  const value = typeof entered === "string" ? entered : "";
  try {
    if (!(await isOwner()) || !orderReferenceSchema.safeParse(reference).success) return { error: "Not allowed." };
    if (form.get("decision") === "not-found") {
      if (!(await rejectPayment(reference))) return { error: "This order is not waiting for a check." };
    } else {
      const delivery = deliverySchema.safeParse(value);
      if (!delivery.success) return { error: delivery.error.issues[0]?.message, value };
      if (!(await confirmPayment(reference, delivery.data))) return { error: "This order is already paid." };
    }
  } catch (error) {
    console.error(`Payment review failed: ${error instanceof Error ? error.name : "unknown error"}.`);
    return { error: "That was not saved. Try again.", value };
  }
  refresh();
  return {};
}
