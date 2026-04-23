import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js Middleware for Route Protection and Security Headers
 */
export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  const isCmsRoute = pathname.startsWith("/cms");
  const isLoginRoute = pathname === "/login";

  // 1. Protection for CMS Routes
  if (isCmsRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 2. Redirect logged-in users away from login page
  if (isLoginRoute && token) {
    return NextResponse.redirect(new URL("/cms", request.url));
  }

  // 3. Apply Security Headers
  const response = NextResponse.next();

  const securityHeaders = {
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=*, microphone=(), geolocation=()",
    "X-XSS-Protection": "1; mode=block",
  };

  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

/**
 * Configure which routes the middleware should run on
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/cms/:path*",
    "/login",
  ],
};
