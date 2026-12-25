"use client";

import { useActionState } from "react";
import { submitPayment, type PaymentState } from "@/app/orders/actions";
import { fieldProps, FormField, fieldStyle } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PaymentForm({ reference }: { reference: string }) {
  const [state, action, pending] = useActionState<PaymentState, FormData>(submitPayment.bind(null, reference), {});
  return (
    <form action={action} noValidate className="space-y-4">
      <FormField id="utr" label="12-digit UPI reference" error={state.error}>
        <input
          {...fieldProps("utr", "utr", state.value, state.error)}
          required
          inputMode="numeric"
          autoComplete="off"
          maxLength={20}
          className={cn(fieldStyle, "h-11 font-mono tracking-wider")}
        />
      </FormField>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending…" : "I have paid"}
      </Button>
    </form>
  );
}
