import "server-only";
import { connectToDatabase } from "@/server/db/connection";
import { Admin } from "@/server/db/models";
import type { AdminRecord } from "@/server/db/models/admin";
import type { ApprovedAdmin } from "@/types/admin";

/** Expects addresses that Clerk has verified. */
export async function isApprovedAdmin(emails: string[]): Promise<boolean> {
  if (emails.length === 0) return false;
  await connectToDatabase();
  return Boolean(await Admin.exists({ _id: { $in: emails.map((email) => email.toLowerCase()) } }));
}

export async function findApprovedAdmins(): Promise<ApprovedAdmin[]> {
  await connectToDatabase();
  const admins = await Admin.find().sort({ createdAt: 1 }).lean<AdminRecord[]>();
  return admins.map(({ _id, createdAt }) => ({ email: _id, since: createdAt }));
}

export async function approveAdmin(email: string): Promise<void> {
  await connectToDatabase();
  await Admin.updateOne({ _id: email.toLowerCase() }, {}, { upsert: true });
}

export async function removeAdmin(email: string): Promise<void> {
  await connectToDatabase();
  await Admin.deleteOne({ _id: email.toLowerCase() });
}
