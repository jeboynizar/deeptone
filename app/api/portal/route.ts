import { NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic"; // 🔥 DIT IS DE KEY

export async function POST() {
  const { auth, clerkClient } = await import("@clerk/nextjs/server");

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const client = await clerkClient();

  const user = await client.users.getUser(userId);
  const stripeCustomerId =
    user.privateMetadata?.stripeCustomerId as string;

  if (!stripeCustomerId) {
    return NextResponse.json(
      { error: "No Stripe customer" },
      { status: 400 }
    );
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  const session = await stripe.billingPortal.sessions.create({
    customer: stripeCustomerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
  });

  return NextResponse.json({ url: session.url });
}
