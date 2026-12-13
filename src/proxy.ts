import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.endsWith("/") || pathname === "/") {
    return NextResponse.next();
  }

  const url = new URL(request.url);
  url.pathname = pathname.replace(/\/+$/, "");

  return new Response(null, {
    status: 308,
    headers: { Location: url.href },
  });
}
