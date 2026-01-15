import { NextResponse } from "next/server";
import Stripe from "stripe";
import { auth, clerkClient } from "@clerk/nextjs/server";

const stripe = new Stripe(process.env.STRIPE_SECRET!, {
  apiVersion: "2025-11-17.clover" as any,
});

export async function POST() {
  const authData = await auth();
const userId = authData.userId;

  if (!userId) return NextResponse.json({ error: "Not logged in" }, { status: 401 });

  const client = await (clerkClient as any)();
  const user = await client.users.getUser(userId);

  const stripeCustomerId = user?.publicMetadata?.stripeCustomerId as string | undefined;
  if (!stripeCustomerId) {
    return NextResponse.json({ error: "No Stripe customer on user" }, { status: 400 });
  }

  const portal = await stripe.billingPortal.sessions.create({
    customer: stripeCustomerId,
    return_url: `${process.env.NEXT_PUBLIC_URL}/settings`,
  });

  return NextResponse.json({ url: portal.url });
}
