"use client";

import Link from "next/link";
import { usePlan } from "@/lib/plan";

export default function Paywall({
  required,
}: {
  required: "pro" | "ultra";
}) {
  const { plan, isLoaded } = usePlan();

  if (!isLoaded) return null;

  const isAllowed =
    (required === "pro" && (plan === "pro" || plan === "ultra")) ||
    (required === "ultra" && plan === "ultra");

  if (isAllowed) return null;

  return (
    <div className="flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full bg-slate-900 border border-purple-500/40 rounded-2xl p-6 text-center">
        <h2 className="text-xl font-semibold mb-2">
          🔒 DeepTone {required.toUpperCase()}
        </h2>
        <p className="text-slate-400 text-sm mb-4">
          Deze functie geeft je meer controle en betere antwoorden.
        </p>
        <Link
          href="/pricing"
          className="inline-flex px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 font-semibold"
        >
          Upgrade
        </Link>
      </div>
    </div>
  );
}
