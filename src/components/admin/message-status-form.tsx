"use client";

import { useActionState } from "react";
import { markMessage, type AdminState } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";

export function MessageStatusForm({ id, done, subject }: { id: string; done: boolean; subject: string }) {
  const next = done ? "new" : "replied";
  const [state, action, pending] = useActionState<AdminState, FormData>(markMessage.bind(null, id, next), {});
  const label = done ? "Mark as new" : "Mark as done";
  return (
    <form action={action} className="mt-5 flex flex-wrap items-center gap-4">
      <Button type="submit" variant="outline" disabled={pending} aria-label={`${label}: ${subject}`}>
        {label}
      </Button>
      {state.error && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
    </form>
  );
}
