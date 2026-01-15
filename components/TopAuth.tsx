"use client";

import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

export default function TopAuth() {
  return (
    <header className="absolute right-6 top-6 flex items-center gap-3 z-50">
      <SignedOut>
        <SignInButton mode="modal">
          <button className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition">
            Inloggen
          </button>
        </SignInButton>

        <SignUpButton mode="modal">
          <button className="px-5 py-2 text-sm font-semibold bg-[#6c47ff] text-white rounded-full hover:opacity-90 transition">
            Aanmelden
          </button>
        </SignUpButton>
      </SignedOut>

      <SignedIn>
        <UserButton appearance={{ elements: { avatarBox: "w-10 h-10" } }} />
      </SignedIn>
    </header>
  );
}
