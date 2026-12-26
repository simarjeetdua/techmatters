import { isAdmin } from "@/server/auth";

/** Lets the header show its admin link. The admin pages do their own check, so this protects nothing. */
export async function GET() {
  return Response.json({ admin: await isAdmin() }, { headers: { "Cache-Control": "private, no-store" } });
}
