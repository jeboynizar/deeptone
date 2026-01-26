import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Alleen deze routes zijn protected
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/tone(.*)",
  "/toxicity(.*)",
  "/strategie(.*)",
  "/rewrite(.*)",
  "/flirt(.*)",
  "/timeline(.*)",
  "/analyze(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    const session = await auth();
    if (!session.isAuthenticated) {
      // Redirect to sign-in page if not authenticated
      return NextResponse.redirect(new URL("/sign-in", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Match alle routes behalve:
     * - _next
     * - static files
     * - sign-in / sign-up
     */
    "/((?!_next|favicon.ico|sign-in|sign-up|api).*)",
  ],
};
