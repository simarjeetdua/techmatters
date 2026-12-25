"use client";

import { useActionState } from "react";
import { reviewPayment, type ReviewState } from "@/app/admin/orders/actions";
import { fieldProps, FormField, fieldStyle } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import type { OwnerOrderView } from "@/types/order";
import { cn } from "@/lib/utils";

export function ReviewForm({ order }: { order: Pick<OwnerOrderView, "reference" | "status"> }) {
  const [state, action, pending] = useActionState<ReviewState, FormData>(reviewPayment.bind(null, order.reference), {});
  const id = `delivery-${order.reference}`;
  return (
    <form action={action} noValidate className="mt-6 space-y-4">
      <FormField id={id} label="How the buyer gets the code (a link or instructions)" error={state.error}>
        <textarea
          {...fieldProps(id, "delivery", state.value, state.error)}
          rows={2}
          maxLength={1000}
          className={cn(fieldStyle, "resize-y py-2.5 leading-7")}
        />
      </FormField>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" name="decision" value="paid" disabled={pending}>
          Money received, send the code
        </Button>
        {order.status === "checking" && (
          <Button type="submit" name="decision" value="not-found" variant="outline" disabled={pending}>
            Payment not found
          </Button>
        )}
      </div>
    </form>
  );
}
