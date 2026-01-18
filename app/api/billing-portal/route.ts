import { NextResponse } from "next/server";
import Stripe from "stripe";
import { auth } from "@clerk/nextjs/server";

export const runtime = "nodejs";

export async function POST() {
  // ✅ Clerk (async!)
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json(
      { error: "Niet ingelogd" },
      { status: 401 }
    );
  }

  // ✅ Stripe key check (voorkomt build crash)
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    return NextResponse.json(
      { error: "Stripe secret key ontbreekt" },
      { status: 500 }
    );
  }

  // ✅ Stripe LAZY init (runtime only)
  const stripe = new Stripe(stripeKey);

  try {
    // later: customerId ophalen en portal session maken
    return NextResponse.json(
      { error: "Billing portal nog niet geconfigureerd" },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Stripe error" },
      { status: 500 }
    );
  }
}
