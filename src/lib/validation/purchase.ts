import { z } from "zod";
import { contactSchema } from "./contact";
import { slugSchema } from "./shared";

/** No price here on purpose: the server reads it from the database. */
export const purchaseSchema = contactSchema.pick({ name: true, email: true }).extend({
  slug: slugSchema,
  note: z.string().trim().max(2000, "Use at most 2000 characters"),
});

export type PurchaseInput = z.output<typeof purchaseSchema>;
export const purchaseFields = ["name", "email", "note"] as const;
export type PurchaseField = (typeof purchaseFields)[number];

// DL- orders were placed before the site was renamed.
export const orderReferenceSchema = z.string().regex(/^(?:TM|DL)-[A-Z2-9]{8}$/);

/** UPI apps call this the UTR, UPI reference or UPI transaction ID. It is always 12 digits. */
export const utrSchema = z
  .string()
  .transform((value) => value.replace(/[\s-]/g, ""))
  .pipe(z.string().regex(/^\d{12}$/, "Enter the 12-digit number from your UPI app"));

export const deliverySchema = z
  .string()
  .trim()
  .min(1, "Say how the buyer gets the code")
  .max(1000, "Use at most 1000 characters");
