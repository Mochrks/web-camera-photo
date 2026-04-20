import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js Middleware for Route Protection
 */
export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const isCmsRoute = request.nextUrl.pathname.startsWith("/cms");
  const isLoginRoute = request.nextUrl.pathname === "/login";

  // If trying to access CMS without token, redirect to login
  if (isCmsRoute && !token) {
    const loginUrl = new URL("/login", request.url);
    // loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If already logged in and trying to access login page, redirect to CMS
  if (isLoginRoute && token) {
    return NextResponse.redirect(new URL("/cms", request.url));
  }

  return NextResponse.next();
}

/**
 * Configure which routes the middleware should run on
 */
export const config = {
  matcher: ["/cms/:path*", "/login"],
};
