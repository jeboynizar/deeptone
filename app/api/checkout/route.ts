import { NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs"; // 🔑 heel belangrijk

export async function POST(req: Request) {
  // ⬇️ Clerk PAS hier importeren
  const { clerkClient, auth } = await import("@clerk/nextjs/server");

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: process.env.STRIPE_PRICE_ID!,
        quantity: 1,
      },
    ],
    metadata: {
      userId,
      plan: "pro",
    },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
  });

  return NextResponse.json({ url: session.url });
}
