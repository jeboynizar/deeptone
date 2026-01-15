import { auth, clerkClient } from "@clerk/nextjs/server";

export async function requirePro() {
  const authData = await auth();
  const userId = authData.userId;

  if (!userId) {
    return { allowed: false };
  }

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  const plan = (user.publicMetadata?.plan as string) || "free";

  if (plan === "free") {
    return { allowed: false };
  }

  return { allowed: true };
}
