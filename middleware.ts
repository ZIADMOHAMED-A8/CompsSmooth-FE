// middleware.ts
import { auth } from "@/app/auth";
import { NextResponse } from "next/server";

// Auth pages: logged-in users are sent to the dashboard instead.
const publicRoutes = ["/login", "/signup", "/reset-password"];
// Open to everyone, signed in or not (pricing and legal pages, e.g. for Paddle review).
// No geo or bot checks run here, so crawlers get a plain 200.
const openRoutes = ["/pricing", "/terms", "/privacy", "/refund-policy", "/refund"];
// Matched exactly, not as a prefix: "/" is the public landing page (dashboard once signed in).
const openExactRoutes = ["/"];

// HTTP -> HTTPS and apex/www redirects are handled by Vercel's domain settings, not here:
// doing it in both places caused a redirect loop.

const isRoute = (pathname: string, route: string) =>
  pathname === route || pathname.startsWith(`${route}/`);

export default auth((req) => {
  const isLoggedIn = !!req.auth?.accessToken;
  const { pathname, search } = req.nextUrl;

  if (
    openExactRoutes.includes(pathname) ||
    openRoutes.some((route) => isRoute(pathname, route))
  ) {
    return NextResponse.next();
  }

  const isPublicRoute = publicRoutes.some((route) => isRoute(pathname, route));

  if (isLoggedIn && isPublicRoute) {
    return NextResponse.redirect(new URL("/", req.nextUrl));
  }

  // Everything else (/profile, /usage, /plans, /checkout, ...) needs a session.
  if (!isLoggedIn && !isPublicRoute) {
    const loginUrl = new URL("/login", req.nextUrl);
    loginUrl.searchParams.set("redirect", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  // Skip API routes, Next.js internals and static files from /public (images,
  // fonts, etc.) so they load without a session instead of redirecting to /login.
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpe?g|gif|svg|webp|avif|ico|txt|xml|woff2?|ttf)$).*)",
  ],
};
