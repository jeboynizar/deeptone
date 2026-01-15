import { NextResponse } from "next/server";
import Stripe from "stripe";
import { auth } from "@clerk/nextjs/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  // ✅ Stripe PAS HIER initialiseren
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  // 👉 HIER jouw bestaande checkout logic
  // bijv. createCheckoutSession, metadata userId / plan etc.

  return NextResponse.json({ ok: true });
}
