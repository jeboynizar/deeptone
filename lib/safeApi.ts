import { NextResponse } from "next/server";

export function ok(data: any) {
  return NextResponse.json({ ok: true, result: data });
}

export function fail(error: any, status = 500) {
  console.error("API ERROR:", error);
  return NextResponse.json(
    {
      ok: false,
      error:
        typeof error === "string"
          ? error
          : error?.message || "Server error",
    },
    { status }
  );
}
