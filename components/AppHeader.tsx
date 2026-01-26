"use client";

import { useRouter } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";

export default function AppHeader() {
  const router = useRouter();
  const { isSignedIn, user } = useUser();

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/70 to-black/40 backdrop-blur-xl border-b border-white/5 shadow-[0_12px_40px_rgba(0,0,0,0.35)]" />
      <div className="relative max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div
          onClick={() => router.push("/")}
          className="flex items-center gap-3 font-semibold text-lg cursor-pointer select-none text-white hover:text-blue-200 transition"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-black font-bold shadow-lg shadow-blue-500/30">
            DT
          </span>
          <span className="tracking-tight">
            Deep<span className="text-blue-400">Tone</span>
          </span>
        </div>

        {!isSignedIn ? (
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/pricing")}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 rounded-full border border-white/10 hover:border-white/30 hover:text-white transition"
            >
              Plans
            </button>
            <button
              onClick={() => router.push("/sign-in")}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-black rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 shadow-lg shadow-blue-500/30 hover:brightness-110 transition"
            >
              Inloggen
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 rounded-full border border-white/10 hover:border-white/30 hover:text-white transition"
            >
              Dashboard
            </button>
            <span className="hidden sm:block text-sm text-slate-300">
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

      {/* Soft gradient that fades into the page content */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[-24px] h-12 bg-gradient-to-b from-black/70 via-black/30 to-transparent" aria-hidden />
    </header>
  );
}
