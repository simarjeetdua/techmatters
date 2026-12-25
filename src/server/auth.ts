import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";
import { ownerEmail } from "@/server/services/email";

/** The security boundary for signed-in content. Call it before reading the data it protects. */
export async function requireUser(): Promise<{ userId: string }> {
  const { isAuthenticated, userId, redirectToSignIn } = await auth();
  if (!isAuthenticated) return redirectToSignIn();
  return { userId };
}

/** The owner is whoever has proved to Clerk that CONTACT_TO_EMAIL is their address. */
export async function isOwner(): Promise<boolean> {
  const { isAuthenticated } = await auth();
  const owner = ownerEmail()?.toLowerCase();
  if (!isAuthenticated || !owner) return false;
  const user = await currentUser();
  return Boolean(
    user?.emailAddresses.some(
      ({ emailAddress, verification }) => emailAddress.toLowerCase() === owner && verification?.status === "verified",
    ),
  );
}
