import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith("/manifest.json") ||
    pathname.startsWith("/logo")
  ) {
    return NextResponse.next();
  }

  return NextResponse.next();
}
