import { z } from "zod";
import { MINIMUM_PRICE_INR } from "@/lib/catalog";

const priceError = `Enter a whole number of rupees, at least ${MINIMUM_PRICE_INR}`;

export const listingSchema = z.object({
  priceInr: z
    .string()
    .trim()
    .regex(/^\d{1,7}$/, priceError)
    .transform(Number)
    .pipe(z.number().min(MINIMUM_PRICE_INR, priceError)),
  published: z.boolean(),
  featured: z.boolean(),
});

export type ListingInput = z.output<typeof listingSchema>;
export const adminEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .pipe(z.email("Enter an email address like name@example.com"));
export const slugSchema = z.string().regex(/^[a-z0-9-]{1,100}$/);
export const messageIdSchema = z.string().regex(/^[a-f0-9]{24}$/);
