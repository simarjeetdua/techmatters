"use client";

import { useActionState } from "react";
import { approve, remove, type TeamState } from "@/app/admin/team/actions";
import { fieldProps, fieldStyle, FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ApproveAdminForm() {
  const [state, action, pending] = useActionState<TeamState, FormData>(approve, {});
  return (
    <form action={action} noValidate>
      <FormField id="admin-email" label="Email address of the new admin" error={state.error}>
        <div className="flex flex-wrap items-end gap-3">
          <input
            {...fieldProps("admin-email", "email", state.email, state.error)}
            type="email"
            autoComplete="off"
            className={cn(fieldStyle, "h-11 min-w-0 flex-1 basis-60")}
          />
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? "Approving" : "Approve admin"}
          </Button>
        </div>
      </FormField>
      <p role="status" className="mt-2 text-sm text-live empty:hidden">
        {state.approved && !pending
          ? `${state.approved} is approved. They get access when they sign in with that address.`
          : ""}
      </p>
    </form>
  );
}

export function RemoveAdminForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<TeamState, FormData>(remove.bind(null, email), {});
  return (
    <form action={action} className="flex flex-wrap items-center gap-4">
      {state.error && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      <Button type="submit" variant="outline" disabled={pending} aria-label={`Remove ${email}`}>
        {pending ? "Removing" : "Remove"}
      </Button>
    </form>
  );
}
