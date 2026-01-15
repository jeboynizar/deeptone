import { auth, clerkClient } from "@clerk/nextjs/server";
import type { Plan } from "@/lib/plan";

export async function getUserAndPlan() {
  const { userId } = await auth();
  if (!userId) return { userId: null, plan: "free" as Plan, user: null };

  const user = await clerkClient.users.getUser(userId);
  const plan = (user.publicMetadata?.plan as Plan) || "free";
  return { userId, plan, user };
}
