"use client";

import { useUser } from "@clerk/nextjs";
import { LoginCard } from "@/components/LoginCard";
import { UpgradeCard } from "@/components/UpgradeCard";

type Plan = "free" | "pro" | "ultra";

export default function RequireAccess({
  requiredPlan,
  children,
}: {
  requiredPlan: Plan;
  children: React.ReactNode;
}) {
  const { user, isLoaded, isSignedIn } = useUser();

  if (!isLoaded) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400 text-sm">Account laden…</p>
      </main>
    );
  }

  if (!isSignedIn) return <LoginCard />;

  const plan = (user.publicMetadata?.plan as Plan) || "free";

  if (plan === "ultra") return <>{children}</>;

  if (requiredPlan === "ultra") return <UpgradeCard target="ultra" />;

  if (requiredPlan === "pro") {
    if (plan === "pro") return <>{children}</>;
    return <UpgradeCard target="pro" />;
  }

  return <>{children}</>;
}
