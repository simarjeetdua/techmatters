import { z } from "zod";

const optionalUrl = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.url({ protocol: /^https?$/ }).default("http://localhost:3000"),
);

const optionalText = z.preprocess((value) => (value === "" ? undefined : value), z.string().optional());

export const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_SITE_URL: optionalUrl,
  MONGODB_URI: z
    .string({ error: "is required" })
    .regex(/^mongodb(\+srv)?:\/\/\S+$/, "must start with mongodb:// or mongodb+srv://"),
  // Without these, contact messages are saved but not emailed.
  RESEND_API_KEY: optionalText,
  CONTACT_TO_EMAIL: optionalText,
  // Resend's shared test sender. It delivers only to the Resend account's own address.
  CONTACT_FROM_EMAIL: optionalText.pipe(z.string().default("onboarding@resend.dev")),
  // Free sending to anyone, buyers included, without owning a domain. Used instead of Resend when set.
  GMAIL_USER: optionalText,
  // Google shows app passwords in groups of four; the spaces are not part of them.
  GMAIL_APP_PASSWORD: optionalText.transform((value) => value?.replace(/\s/g, "")),
  // Where buyers pay. Without it, orders are saved and payment is arranged by email.
  UPI_ID: optionalText.pipe(z.string().regex(/^[\w.-]{2,}@[a-zA-Z][a-zA-Z0-9]+$/, "must look like name@bank").optional()),
  UPI_NAME: optionalText.pipe(z.string().max(50).default("Simarjeet Singh Dua")),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

/** Reports which variables are wrong without ever including their values. */
export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const result = serverEnvSchema.safeParse(source);
  if (result.success) return result.data;

  const problems = result.error.issues.map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`);
  throw new Error(`Invalid environment configuration:\n${problems.join("\n")}\nSee .env.example.`);
}
