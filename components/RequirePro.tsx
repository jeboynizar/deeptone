import { auth, clerkClient } from "@clerk/nextjs/server";
import ProLock from "@/components/ProLock";

export async function requirePro(title: string) {
  const { userId } = auth();
  if (!userId) return { allowed: false, ui: null };

  const user = await clerkClient.users.getUser(userId);
  const plan = (user.publicMetadata?.plan as string) || "free";

  if (plan === "free") {
    return {
      allowed: false,
      ui: <ProLock title={title} />,
    };
  }

  return { allowed: true };
}
