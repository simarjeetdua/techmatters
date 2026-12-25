import { z } from "zod";

const singleLine = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `Enter ${label}`)
    .max(max, `Use at most ${max} characters`)
    .regex(/^[^\r\n]*$/, "Use a single line");

export const contactSchema = z.object({
  name: singleLine("your name", 100),
  email: z.string().trim().min(1, "Enter your email address").max(254).pipe(z.email("Enter an email address like name@example.com")),
  subject: singleLine("a subject", 150),
  message: z.string().trim().min(10, "Write at least 10 characters").max(5000, "Use at most 5000 characters"),
});

export type ContactInput = z.output<typeof contactSchema>;
export const contactFields = ["name", "email", "subject", "message"] as const;
export type ContactField = (typeof contactFields)[number];
