"use client";

import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function AppTopbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/60 backdrop-blur">
      <div className="h-16 px-6 md:px-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-300">
            <span className="font-semibold text-white">DeepTone</span>
            <span className="text-slate-400"> · Dashboard</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-white">
                Inloggen
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="px-5 py-2 text-sm font-semibold rounded-full bg-[#6c47ff] hover:bg-[#5939d1]">
                Aanmelden
              </button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <Link
              href="/pricing"
              className="hidden sm:inline-flex px-3 py-2 text-sm rounded-xl border border-white/10 hover:border-white/20 text-slate-200"
            >
              Upgrade
            </Link>
            <UserButton appearance={{ elements: { avatarBox: "w-9 h-9" } }} />
          </SignedIn>
        </div>
      </div>
    </header>
  );
}
