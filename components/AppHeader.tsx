"use client";

import { useRouter } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";

export default function AppHeader() {
  const router = useRouter();
  const { isSignedIn, user } = useUser();

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Ambient glow behind header */}
      <div className="pointer-events-none absolute inset-x-0 top-[-40px] h-32 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.28),transparent_55%)] blur-2xl" aria-hidden />

      {/* Accent line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" aria-hidden />

      <div className="relative max-w-6xl mx-auto px-5 py-3">
        <div className="h-14 flex items-center justify-between rounded-full border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.35)] px-4 sm:px-6">
          <div
            onClick={() => router.push("/")}
            className="flex items-center gap-3 font-semibold text-base sm:text-lg cursor-pointer select-none text-white hover:text-blue-200 transition"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-emerald-400 text-black font-bold shadow-lg shadow-blue-500/30">
              DT
            </span>
            <span className="tracking-tight">
              Deep<span className="text-blue-300">Tone</span>
            </span>
          </div>

          {!isSignedIn ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => router.push("/pricing")}
                className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-100 rounded-full border border-white/10 hover:border-white/30 hover:text-white transition"
              >
                Prijzen
              </button>
              <button
                onClick={() => router.push("/sign-up")}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-900 rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-300 shadow-lg shadow-amber-300/30 hover:brightness-110 transition"
              >
                Start gratis
              </button>
              <button
                onClick={() => router.push("/sign-in")}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-black rounded-full bg-white hover:shadow-lg hover:shadow-white/20 transition"
              >
                Inloggen
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push("/dashboard")}
                className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-100 rounded-full border border-white/10 hover:border-white/30 hover:text-white transition"
              >
                Dashboard
              </button>
              <span className="hidden sm:block text-sm text-slate-200">
                {user?.firstName ?? "Account"}
              </span>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10 border border-white/15 rounded-full",
                  },
                }}
                afterSignOutUrl="/"
              />
            </div>
          )}
        </div>
      </div>

      {/* Soft fade into content */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[-28px] h-14 bg-gradient-to-b from-black/70 via-black/30 to-transparent" aria-hidden />
    </header>
  );
}
