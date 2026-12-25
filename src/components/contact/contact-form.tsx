"use client";

import { useActionState } from "react";
import { sendContactMessage, type ContactState } from "@/app/contact/actions";
import { fieldProps, FormField, fieldStyle } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import type { ContactField } from "@/lib/validation/contact";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContactMessage, { status: "idle" });

  if (state.status === "sent")
    return (
      <div role="status" className="animate-rise rounded-xl border bg-card p-6 sm:p-8">
        <p className="text-xl font-medium">Message received</p>
        <p className="mt-2 leading-7 text-muted-foreground">Thank you. The reply will come to the email address you gave.</p>
      </div>
    );

  const field = (name: ContactField) => ({
    ...fieldProps(`contact-${name}`, name, state.values?.[name], state.errors?.[name]),
    required: true,
  });

  return (
    // The server does the checking, so everyone gets the same messages in the same place.
    <form action={action} noValidate className="space-y-5 rounded-xl border bg-card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-name" label="Name" error={state.errors?.name}>
          <input {...field("name")} autoComplete="name" maxLength={100} className={cn(fieldStyle, "h-11")} />
        </FormField>
        <FormField id="contact-email" label="Email" error={state.errors?.email}>
          <input {...field("email")} type="email" autoComplete="email" maxLength={254} className={cn(fieldStyle, "h-11")} />
        </FormField>
      </div>
      <FormField id="contact-subject" label="Subject" error={state.errors?.subject}>
        <input {...field("subject")} maxLength={150} className={cn(fieldStyle, "h-11")} />
      </FormField>
      <FormField id="contact-message" label="Message" error={state.errors?.message}>
        <textarea {...field("message")} rows={5} maxLength={5000} className={cn(fieldStyle, "resize-y py-2.5 leading-7")} />
      </FormField>
      <div hidden>
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </Button>
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      </div>
    </form>
  );
}
