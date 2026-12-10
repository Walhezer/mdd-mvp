import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

const PROTECTED_ROUTES = ["/articles", "/themes", "/profile"];
const PUBLIC_ONLY_ROUTES = ["/", "/login", "/register"];

/**
 * Intercepts incoming requests to enforce authentication rules:
 * - Redirects unauthenticated users away from protected routes to `/login`.
 * - Redirects authenticated users away from public-only auth pages to `/articles`.
 *
 * @param request - Incoming Next.js request.
 * @returns A redirect response or `NextResponse.next()` to continue.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );
  const isPublicOnlyRoute = PUBLIC_ONLY_ROUTES.includes(pathname);

  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isPublicOnlyRoute && session) {
    return NextResponse.redirect(new URL("/articles", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};