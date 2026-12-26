import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { isApprovedAdmin } from "@/server/services/admin-access";
import { ownerEmail } from "@/server/services/email";

/** The security boundary for signed-in content. Call it before reading the data it protects. */
export async function requireUser(): Promise<{ userId: string }> {
  const { isAuthenticated, userId, redirectToSignIn } = await auth();
  if (!isAuthenticated) return redirectToSignIn();
  return { userId };
}

/** Addresses the signed-in person has proved to Clerk are theirs. */
async function verifiedEmails(): Promise<string[]> {
  const { isAuthenticated } = await auth();
  if (!isAuthenticated) return [];
  const user = await currentUser();
  return (user?.emailAddresses ?? [])
    .filter(({ verification }) => verification?.status === "verified")
    .map(({ emailAddress }) => emailAddress.toLowerCase());
}

const includesOwner = (emails: string[]) => {
  const owner = ownerEmail()?.toLowerCase();
  return Boolean(owner) && emails.includes(owner!);
};

/** The owner holds CONTACT_TO_EMAIL, and is the only person who can approve or remove admins. */
export async function isOwner(): Promise<boolean> {
  return includesOwner(await verifiedEmails());
}

/** The owner, or someone the owner has approved. */
export async function isAdmin(): Promise<boolean> {
  const emails = await verifiedEmails();
  return includesOwner(emails) || isApprovedAdmin(emails);
}

/** For admin pages. Everyone else sees the same page as for an address that does not exist. */
export async function requireAdmin(): Promise<void> {
  await requireUser();
  // The database driver reads the clock, which Next allows only after this.
  await io();
  if (!(await isAdmin())) notFound();
}
