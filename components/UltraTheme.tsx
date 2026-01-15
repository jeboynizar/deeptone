"use client";

import { useSearchParams } from "next/navigation";
import React from "react";

export default function UltraTheme({ children }: { children: React.ReactNode }) {

  const params = useSearchParams();
  const plan = params.get("plan") || "free";

  const theme =
    plan === "ultra"
      ? "from-yellow-900/40 via-yellow-800/20 to-black"
      : plan === "pro"
      ? "from-blue-900/20 via-blue-800/10 to-black"
      : "from-slate-900 via-slate-900 to-black";

  return (
    <div
      className={`min-h-screen w-full bg-gradient-to-b ${theme} flex justify-center`}
    >
      {/* Content stays centered */}
      <div className="w-full max-w-6xl px-4">
        {children}
      </div>
    </div>
  );
}
