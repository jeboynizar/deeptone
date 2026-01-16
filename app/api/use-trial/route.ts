import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";


export async function POST(req: Request) {
  const authData = await auth();
  const userId = authData.userId;

  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { feature } = await req.json();

  const client = await clerkClient();
  await client.users.updateUserMetadata(userId, {
    publicMetadata: {
      trials: {
        [feature]: true,
      },
    },
  });

  return NextResponse.json({ success: true });
}
