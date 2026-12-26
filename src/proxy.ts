import { clerkMiddleware } from "@clerk/nextjs/server";

/**
 * Sends signed-out visitors to the sign-in page before a private page starts loading.
 * This is only a convenience: the pages check the session themselves through requireUser().
 */
export default clerkMiddleware(
  async (auth, request) => {
    if (!/^\/(?:projects|orders|admin)\//.test(`${request.nextUrl.pathname}/`)) return;
    const { isAuthenticated, redirectToSignIn } = await auth();
    if (!isAuthenticated) return redirectToSignIn();
  },
  { signInUrl: "/sign-in" },
);

// Public pages skip Clerk entirely, so they stay static. That includes the project pages: with test keys, Clerk first
// sends new visitors through its own address, which search engines may not follow.
export const config = {
  matcher: [
    "/projects/:slug/buy",
    "/projects/:slug/inside",
    "/orders/:path*",
    "/admin/:path*",
    "/sign-in/:path*",
    "/__clerk/:path*",
  ],
};
