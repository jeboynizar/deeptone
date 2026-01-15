import { auth, clerkClient } from "@clerk/nextjs/server";
import type { Plan } from "@/lib/plan";

export async function getUserAndPlan() {
  const authData = await auth();
  const userId = authData.userId;

  if (!userId) {
    return { userId: null, plan: "free" as Plan, user: null };
  }

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  const plan = (user.publicMetadata?.plan as Plan) || "free";
  return { userId, plan, user };
}
