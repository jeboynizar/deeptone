import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { feature } = await req.json();

  await clerkClient.users.updateUserMetadata(userId, {
    publicMetadata: {
      trials: {
        [feature]: true,
      },
    },
  });

  return NextResponse.json({ success: true });
}
