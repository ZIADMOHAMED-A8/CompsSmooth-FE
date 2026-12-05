// middleware.ts
import { auth } from "@/app/auth";
import { NextResponse } from "next/server";
const publicRoutes = ["/login", "/signup", "/reset-password"];
// Open to everyone, signed in or not (pricing and legal pages, e.g. for Paddle review).
const openRoutes = ["/pricing", "/terms", "/privacy", "/refund-policy"];

const isRoute = (pathname: string, route: string) =>
  pathname === route || pathname.startsWith(`${route}/`);

export default auth((req) => {
  const isLoggedIn = !!req.auth?.accessToken;
  const { pathname } = req.nextUrl;

  if (openRoutes.some((route) => isRoute(pathname, route))) {
    return NextResponse.next();
  }

  const isPublicRoute = publicRoutes.some((route) => isRoute(pathname, route));

  if (isLoggedIn && isPublicRoute) {
    return NextResponse.redirect(new URL("/", req.nextUrl));
  }

  if (!isLoggedIn && !isPublicRoute) {
    const loginUrl = new URL("/login", req.nextUrl);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.href);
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
