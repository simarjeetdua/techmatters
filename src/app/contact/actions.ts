"use server";

import { headers } from "next/headers";
import { contactFields, contactSchema, type ContactField } from "@/lib/validation/contact";
import { submitContactMessage } from "@/server/services/contact";

export interface ContactState {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
}

export async function sendContactMessage(_previous: ContactState, form: FormData): Promise<ContactState> {
  const values = Object.fromEntries(
    contactFields.map((field) => {
      const value = form.get(field);
      return [field, typeof value === "string" ? value : ""];
    }),
  ) as Record<ContactField, string>;

  // People never see this field. Bots that fill it in get the same answer as everyone else.
  if (form.get("website")) return { status: "sent" };

  const result = contactSchema.safeParse(values);
  if (!result.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of result.error.issues) errors[issue.path[0] as ContactField] ??= issue.message;
    return { status: "error", message: "Check the highlighted fields.", errors, values };
  }

  try {
    const requestHeaders = await headers();
    const address = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if ((await submitContactMessage(result.data, address)) === "rate-limited")
      return { status: "error", message: "Too many messages for now. Try again in an hour, or use one of the links.", values };
    return { status: "sent" };
  } catch (error) {
    console.error(`Contact form failed: ${error instanceof Error ? error.name : "unknown error"}.`);
    return { status: "error", message: "Your message was not sent. Try again, or use one of the links.", values };
  }
}
