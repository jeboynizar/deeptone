import { NextResponse } from "next/server";
import Stripe from "stripe";
import { auth } from "@clerk/nextjs/server";

const stripe = new Stripe(process.env.STRIPE_SECRET!, {
  apiVersion: "2023-10-16" as any,
});

const PRICE_IDS = {
  pro: process.env.STRIPE_PRICE_PRO!,
  ultra: process.env.STRIPE_PRICE_ULTRA!,
} as const;

type Plan = keyof typeof PRICE_IDS;

export async function POST(req: Request) {
const authData = await auth();
const userId = authData.userId;

  if (!userId) return NextResponse.json({ error: "Niet ingelogd" }, { status: 401 });

  const { plan } = (await req.json()) as { plan: Plan };
  if (!plan || !(plan in PRICE_IDS))
    return NextResponse.json({ error: "Ongeldig plan" }, { status: 400 });

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: PRICE_IDS[plan], quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?success=1`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/pricing?canceled=1`,
    metadata: { userId, plan },
  });

  return NextResponse.json({ url: session.url });
}
