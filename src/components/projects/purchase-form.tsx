"use client";

import { useActionState } from "react";
import { startOrder, type PurchaseState } from "@/app/projects/actions";
import { fieldProps, FormField, fieldStyle } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import type { PurchaseField } from "@/lib/validation/purchase";
import { cn } from "@/lib/utils";

export function PurchaseForm({ slug }: { slug: string }) {
  const [state, action, pending] = useActionState<PurchaseState, FormData>(startOrder.bind(null, slug), {
    status: "idle",
  });

  const field = (name: PurchaseField) => fieldProps(`purchase-${name}`, name, state.values?.[name], state.errors?.[name]);

  return (
    <form action={action} noValidate className="space-y-5">
      <FormField id="purchase-name" label="Name" error={state.errors?.name}>
        <input {...field("name")} required autoComplete="name" maxLength={100} className={cn(fieldStyle, "h-11")} />
      </FormField>
      <FormField id="purchase-email" label="Email" error={state.errors?.email}>
        <input {...field("email")} required type="email" autoComplete="email" maxLength={254} className={cn(fieldStyle, "h-11")} />
      </FormField>
      <FormField id="purchase-note" label="Anything to add? (optional)" error={state.errors?.note}>
        <textarea {...field("note")} rows={3} maxLength={2000} className={cn(fieldStyle, "resize-y py-2.5 leading-7")} />
      </FormField>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Creating your order…" : "Continue to payment"}
        </Button>
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      </div>
    </form>
  );
}
