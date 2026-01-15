"use client";

import { useUser } from "@clerk/nextjs";

export type Plan = "free" | "pro" | "ultra";

export function planRank(plan: Plan) {
  if (plan === "ultra") return 2;
  if (plan === "pro") return 1;
  return 0;
}

export function usePlan() {
  const { user, isLoaded } = useUser();

  const plan =
    (user?.publicMetadata?.plan as Plan) || "free";

  return {
    plan,
    isLoaded,
    isPro: plan === "pro" || plan === "ultra",
    isUltra: plan === "ultra",
  };
}
