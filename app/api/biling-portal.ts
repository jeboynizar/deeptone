import { NextResponse } from "next/server";
import Stripe from "stripe";
import { auth } from "@clerk/nextjs/server";

const stripe = new Stripe(process.env.STRIPE_SECRET!, {
  apiVersion: "2023-10-16" as any,
});

export async function POST() {
 const authData = await auth();
const userId = authData.userId;

  if (!userId) return NextResponse.json({ error: "Niet ingelogd" }, { status: 401 });

  // Simpel: Portal zonder customer lookup (beste is: stripeCustomerId opslaan in Clerk metadata)
  // Voor nu: stuur user naar Stripe Customer Portal via customerId (later toevoegen)
  return NextResponse.json({ error: "Portal: voeg stripeCustomerId toe in metadata" }, { status: 400 });
}
