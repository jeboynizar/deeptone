"use client";

import Link from "next/link";
import { getUserTier, hasProFeatures, hasUltraFeatures, type UserTier } from "@/lib/premium";

type PremiumLockProps = {
  tierNeeded: "pro" | "ultra";
  children: React.ReactNode;
};

export default function PremiumLock({ tierNeeded, children }: PremiumLockProps) {
  const tier = getUserTier();

  const allowed =
    tierNeeded === "pro"
      ? hasProFeatures(tier)
      : hasUltraFeatures(tier);

  if (allowed) {
    return <>{children}</>;
  }

  const isUltra = tierNeeded === "ultra";

  return (
    <main className="min-h-screen p-8 flex items-start justify-center">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-md border border-gray-200 p-6 text-center">
        <div className="text-4xl mb-2">🔒</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {isUltra ? "Ultra feature" : "Pro feature"}
        </h1>
        <p className="text-gray-600 mb-4">
          Deze functie is alleen beschikbaar voor{" "}
          <span className="font-semibold">
            {isUltra ? "DeepTone Ultra (€20/mnd)" : "DeepTone Pro (€5/mnd of hoger)"}
          </span>.
        </p>

        <Link
          href="/pricing"
          className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 shadow-md"
        >
          Bekijk abonnementen
        </Link>

        <p className="mt-3 text-xs text-gray-500">
          Tip: je kunt altijd de gratis Analyzer en Chatbot blijven gebruiken.
        </p>
      </div>
    </main>
  );
}
