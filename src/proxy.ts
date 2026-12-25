import { clerkMiddleware } from "@clerk/nextjs/server";

/**
 * Sends signed-out visitors to the sign-in page before any project or order page starts loading.
 * This is only a convenience: the pages check the session themselves through requireUser().
 */
export default clerkMiddleware(
  async (auth, request) => {
    if (!/^\/(?:projects|orders|admin)(?:\/|$)/.test(request.nextUrl.pathname)) return;
    const { isAuthenticated, redirectToSignIn } = await auth();
    if (!isAuthenticated) return redirectToSignIn();
  },
  { signInUrl: "/sign-in" },
);

// Public pages skip Clerk entirely, so they stay static.
export const config = {
  matcher: [
    "/projects/:path*",
    "/orders/:path*",
    "/admin/:path*",
    "/sign-in/:path*",
    "/__clerk/:path*",
  ],
};
