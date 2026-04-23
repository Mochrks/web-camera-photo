import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

/**
 * Next.js Middleware for Route Protection and Security Headers
 */
export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  const isCmsRoute = pathname.startsWith("/cms");
  const isLoginRoute = pathname === "/login";

  // 1. JWT Verification for CMS Routes
  if (isCmsRoute) {
    if (!token) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      // Verify token authenticity
      // IMPORTANT: Set JWT_SECRET in your environment variables
      const secret = new TextEncoder().encode(
        process.env.JWT_SECRET || "default_development_secret_change_me"
      );
      await jwtVerify(token, secret);
    } catch (error) {
      console.error("Middleware JWT verification failed:", error);
      // Token is invalid or expired
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", pathname);

      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete("token"); // Clear invalid token
      return response;
    }
  }

  // 2. Redirect logged-in users away from login page
  if (isLoginRoute && token) {
    try {
      const secret = new TextEncoder().encode(
        process.env.JWT_SECRET || "default_development_secret_change_me"
      );
      await jwtVerify(token, secret);
      return NextResponse.redirect(new URL("/cms", request.url));
    } catch (error) {
      // If token is invalid on login page, just allow access to login
      console.warn("Invalid token detected on login route, allowing access.", error);
    }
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
