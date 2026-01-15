"use client";

import { useState } from "react";
import { useUser, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";

type Plan = "free" | "pro" | "ultra";

export default function PlanSwitcher() {
  const { user } = useUser();
  const [loadingPlan, setLoadingPlan] = useState<Plan | null>(null);

  // 🔹 Lees plan uit Clerk publicMetadata
  const rawPlan = (user?.publicMetadata?.plan as string) || "free";
  const plan: Plan =
    rawPlan === "pro" || rawPlan === "ultra" ? (rawPlan as Plan) : "free";

  async function startCheckout(targetPlan: "pro" | "ultra") {
    try {
      setLoadingPlan(targetPlan);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: targetPlan }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Geen checkout URL ontvangen:", data);
        alert("Kon checkout niet starten. Probeer opnieuw.");
      }
    } catch (err) {
      console.error(err);
      alert("Er ging iets mis bij het starten van de betaling.");
    } finally {
      setLoadingPlan(null);
    }
  }

  // 🔹 Kleine styling helper
  function planLabel(p: Plan) {
    if (p === "free") return "Free";
    if (p === "pro") return "Pro";
    return "Ultra";
  }

  function planColor(p: Plan) {
    if (p === "free") return "bg-slate-800 text-slate-200 border-slate-600";
    if (p === "pro") return "bg-blue-600 text-white border-blue-400";
    return "bg-yellow-500 text-slate-900 border-yellow-300";
  }

  return (
    <div className="mb-6 flex items-center justify-between gap-3 text-xs">
      {/* Linkerkant: user info */}
      <div className="flex items-center gap-2">
        <SignedOut>
          <span className="text-slate-400 hidden md:inline">
            Niet ingelogd.
          </span>
          <SignInButton mode="redirect">
            <button className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium">
              Inloggen
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <div className="flex items-center gap-2">
            <span className="text-slate-300 hidden sm:inline">
              Hey, {user?.firstName || "strijder"}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[11px] font-semibold ${planColor(
                plan
              )}`}
            >
              Plan: {planLabel(plan)}
            </span>
          </div>
        </SignedIn>
      </div>

      {/* Rechterkant: upgrade knoppen */}
      <SignedIn>
        <div className="flex items-center gap-2">
          {plan === "free" && (
            <>
              <button
                onClick={() => startCheckout("pro")}
                disabled={loadingPlan === "pro"}
                className="px-3 py-1.5 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 disabled:bg-blue-300"
              >
                {loadingPlan === "pro" ? "Pro laden..." : "Upgrade Pro (€5)"}
              </button>
              <button
                onClick={() => startCheckout("ultra")}
                disabled={loadingPlan === "ultra"}
                className="px-3 py-1.5 rounded-lg bg-yellow-400 text-slate-900 font-semibold hover:bg-yellow-300 disabled:bg-yellow-200"
              >
                {loadingPlan === "ultra" ? "Ultra laden..." : "Ultra (€20)"}
              </button>
            </>
          )}

          {plan === "pro" && (
            <button
              onClick={() => startCheckout("ultra")}
              disabled={loadingPlan === "ultra"}
              className="px-3 py-1.5 rounded-lg bg-yellow-400 text-slate-900 font-semibold hover:bg-yellow-300 disabled:bg-yellow-200"
            >
              {loadingPlan === "ultra"
                ? "Ultra laden..."
                : "Upgrade naar Ultra"}
            </button>
          )}

          {plan === "ultra" && (
            <span className="text-[11px] text-yellow-200">
              Ultra actief ⚡ Je hebt alle features.
            </span>
          )}
        </div>
      </SignedIn>
    </div>
  );
}
