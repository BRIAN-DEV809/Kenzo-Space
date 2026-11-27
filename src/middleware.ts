import { NextRequest, NextResponse } from "next/server";

function decodeJWTPayload(token: string): { role?: string } | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = Buffer.from(parts[1], "base64url").toString("utf8");
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const token = request.cookies.get("kenzo_token")?.value;
  const { pathname } = request.nextUrl;

  const isProtectedClient = pathname.startsWith("/dashboard");
  const isProtectedAdmin = pathname.startsWith("/admin");
  const isAuthPage = pathname === "/login" || pathname === "/signup";

  if (isProtectedClient || isProtectedAdmin) {
    if (!token) {
      return NextResponse.redirect(new URL(`/login?redirect=${pathname}`, request.url));
    }
    const payload = decodeJWTPayload(token);
    if (!payload) {
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("kenzo_token");
      return response;
    }
    if (isProtectedAdmin && payload.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  if (isAuthPage && token) {
    const payload = decodeJWTPayload(token);
    if (payload?.role) {
      return NextResponse.redirect(new URL(payload.role === "admin" ? "/admin" : "/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/login", "/signup"],
};
