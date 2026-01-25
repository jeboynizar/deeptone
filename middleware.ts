import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    const sessionAuth = await auth();
    if (!sessionAuth.isAuthenticated) {
      return Response.redirect("/sign-in");
    }
  }
});

export const config = {
  matcher: [
    "/((?!_next|manifest.json|favicon.ico|.*\\.png|.*\\.svg|.*\\.ico).*)",
  ],
};
