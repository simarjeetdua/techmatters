"use client";

import { useActionState } from "react";
import { saveListing, type AdminState } from "@/app/admin/actions";
import { fieldProps, fieldStyle } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProjectListing } from "@/types/admin";

export function ListingForm({ project }: { project: ProjectListing }) {
  const [state, action, pending] = useActionState<AdminState, FormData>(saveListing.bind(null, project.slug), {});
  const id = `price-${project.slug}`;
  const price = state.price ?? project.priceInr?.toString();
  return (
    <form action={action} noValidate className="grid items-center gap-x-8 gap-y-4 py-6 md:grid-cols-[1fr_9rem_auto_auto_auto]">
      <h2 className="text-lg font-medium">{project.title}</h2>
      <div>
        <label htmlFor={id} className="text-sm text-muted-foreground">
          Price in rupees
        </label>
        <input
          {...fieldProps(id, "priceInr", price, state.error)}
          inputMode="numeric"
          className={cn(fieldStyle, "h-10 tabular-nums")}
        />
      </div>
      <Checkbox name="published" label="Published" checked={project.published} />
      <Checkbox name="featured" label="Featured" checked={project.featured} />
      <Button type="submit" variant="outline" disabled={pending} aria-label={`Save ${project.title}`}>
        {pending ? "Saving" : "Save"}
      </Button>
      <p
        id={`${id}-error`}
        role="status"
        className={cn("text-sm empty:hidden md:col-span-full", state.error ? "text-destructive" : "text-live")}
      >
        {state.error ?? (state.saved && !pending ? "Saved. The site now shows this." : "")}
      </p>
    </form>
  );
}

function Checkbox({ name, label, checked }: { name: string; label: string; checked: boolean }) {
  return (
    <label className="flex min-h-10 items-center gap-2.5 text-sm">
      <input type="checkbox" name={name} defaultChecked={checked} className="size-4 accent-primary" />
      {label}
    </label>
  );
}
