"use client";

import { ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function GlowWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const plan = search.get("plan");

  let glow = "from-blue-500/20";
  if (pathname.startsWith("/flirt")) glow = "from-pink-500/25";
  if (pathname.startsWith("/toxicity")) glow = "from-red-500/25";
  if (pathname.startsWith("/timeline")) glow = "from-violet-500/25";
  if (pathname.startsWith("/strategie")) glow = "from-emerald-500/25";

  const ultraBoost =
    plan === "ultra" ? "from-yellow-500/20 via-slate-950" : "via-slate-950";

  return (
    <div
      className={`flex-1 min-h-screen bg-gradient-to-br ${glow} ${ultraBoost} to-slate-950`}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </div>
  );
}
