"use client";

import { useActionState } from "react";
import { confirmReceipt, type PaymentState } from "@/app/orders/actions";
import { Button } from "@/components/ui/button";

export function ReceiptButton({ reference }: { reference: string }) {
  const [state, action, pending] = useActionState<PaymentState>(confirmReceipt.bind(null, reference), {});
  return (
    <form action={action} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "Saving…" : "I received the code"}
      </Button>
      <p role="alert" className="text-sm text-destructive">
        {state.error}
      </p>
    </form>
  );
}
