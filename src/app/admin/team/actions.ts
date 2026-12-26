"use server";

import { refresh } from "next/cache";
import { adminEmailSchema } from "@/lib/validation/admin";
import { isOwner } from "@/server/auth";
import { approveAdmin, removeAdmin } from "@/server/services/admin-access";
import { ownerEmail } from "@/server/services/email";

export interface TeamState {
  error?: string;
  approved?: string;
  /** What was typed, given back after a mistake. */
  email?: string;
}

const failed = (error: unknown): TeamState => {
  console.error(`Changing admins failed: ${error instanceof Error ? error.name : "unknown error"}.`);
  return { error: "That was not saved. Try again." };
};

/** Both actions are for the owner alone. An approved admin cannot approve or remove anyone. */
export async function approve(_previous: TeamState, form: FormData): Promise<TeamState> {
  const typed = String(form.get("email") ?? "").slice(0, 254);
  let approved: string;
  try {
    if (!(await isOwner())) return { error: "Not allowed.", email: typed };
    const email = adminEmailSchema.safeParse(typed);
    if (!email.success) return { error: email.error.issues[0]?.message, email: typed };
    if (email.data === ownerEmail()?.toLowerCase()) return { error: "You are already the owner.", email: typed };
    approved = email.data;
    await approveAdmin(approved);
  } catch (error) {
    return { ...failed(error), email: typed };
  }
  refresh();
  return { approved };
}

export async function remove(email: string, _previous: TeamState, _form: FormData): Promise<TeamState> {
  void _form;
  try {
    const parsed = adminEmailSchema.safeParse(email);
    if (!(await isOwner()) || !parsed.success) return { error: "Not allowed." };
    await removeAdmin(parsed.data);
  } catch (error) {
    return failed(error);
  }
  refresh();
  return {};
}
