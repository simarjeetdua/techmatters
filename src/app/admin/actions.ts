"use server";

import { refresh, updateTag } from "next/cache";
import { listingSchema, messageIdSchema, slugSchema } from "@/lib/validation/admin";
import { isAdmin } from "@/server/auth";
import { setMessageStatus, updateListing } from "@/server/services/admin";
import { PROJECTS_TAG } from "@/server/services/projects";

export interface AdminState {
  error?: string;
  saved?: boolean;
  /** What was typed, given back after a mistake. */
  price?: string;
}

const failed = (task: string, error: unknown): AdminState => {
  console.error(`${task} failed: ${error instanceof Error ? error.name : "unknown error"}.`);
  return { error: "That was not saved. Try again." };
};

/** Server actions can be called without opening the page, so each one checks for an admin itself. */
export async function saveListing(slug: string, _previous: AdminState, form: FormData): Promise<AdminState> {
  const price = String(form.get("priceInr") ?? "");
  try {
    if (!(await isAdmin()) || !slugSchema.safeParse(slug).success) return { error: "Not allowed.", price };
    const listing = listingSchema.safeParse({
      priceInr: price,
      published: form.get("published") === "on",
      featured: form.get("featured") === "on",
    });
    if (!listing.success) return { error: listing.error.issues[0]?.message, price };
    if (!(await updateListing(slug, listing.data))) return { error: "This project no longer exists.", price };
  } catch (error) {
    return { ...failed("Saving a project", error), price };
  }
  updateTag(PROJECTS_TAG);
  refresh();
  return { saved: true };
}

export async function markMessage(
  id: string,
  status: "new" | "replied",
  _previous: AdminState,
  _form: FormData,
): Promise<AdminState> {
  void _form;
  try {
    if (!(await isAdmin()) || !messageIdSchema.safeParse(id).success) return { error: "Not allowed." };
    if (status !== "new" && status !== "replied") return { error: "Not allowed." };
    if (!(await setMessageStatus(id, status))) return { error: "This message no longer exists." };
  } catch (error) {
    return failed("Updating a message", error);
  }
  refresh();
  return {};
}
