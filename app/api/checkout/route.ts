import { NextResponse } from "next/server";
import Stripe from "stripe";


export const runtime = "nodejs";
export const dynamic = "force-dynamic";


export async function POST() {
  // ✅ LAZY Clerk import (ESSENTIEEL)
  const { auth, clerkClient } = await import("@clerk/nextjs/server");

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  // ✅ Clerk client pas HIER maken
  const client = await clerkClient();

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: (
      await client.users.getUser(userId)
    ).privateMetadata?.stripeCustomerId as string,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
  });

  return NextResponse.json({ url: portalSession.url });
}
