"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { purchaseFields, purchaseSchema, type PurchaseField } from "@/lib/validation/purchase";
import { createOrder } from "@/server/services/orders";

export interface PurchaseState {
  status: "idle" | "error";
  message?: string;
  errors?: Partial<Record<PurchaseField, string>>;
  values?: Partial<Record<PurchaseField, string>>;
}

/** The slug is fixed by the page, but it still arrives from the browser and is checked like any input. */
export async function startOrder(slug: string, _previous: PurchaseState, form: FormData): Promise<PurchaseState> {
  const values = Object.fromEntries(
    purchaseFields.map((field) => {
      const value = form.get(field);
      return [field, typeof value === "string" ? value : ""];
    }),
  ) as Record<PurchaseField, string>;

  let reference: string;
  try {
    const { userId } = await auth();
    if (!userId) return { status: "error", message: "You are signed out. Sign in again to send this.", values };

    const result = purchaseSchema.safeParse({ ...values, slug });
    if (!result.success) {
      const errors: PurchaseState["errors"] = {};
      for (const issue of result.error.issues) errors[issue.path[0] as PurchaseField] ??= issue.message;
      return { status: "error", message: "Check the highlighted fields.", errors, values };
    }

    const outcome = await createOrder(result.data, userId);
    if (outcome.status !== "created") {
      const message =
        outcome.status === "rate-limited"
          ? "Too many orders for now. Try again in an hour."
          : "This project is not for sale at the moment.";
      return { status: "error", message, values };
    }
    reference = outcome.reference;
  } catch (error) {
    console.error(`Order failed: ${error instanceof Error ? error.name : "unknown error"}.`);
    return { status: "error", message: "Your order was not created. Try again, or use the contact page.", values };
  }
  // Outside the try block, because redirect works by throwing.
  redirect(`/orders/${reference}`);
}
