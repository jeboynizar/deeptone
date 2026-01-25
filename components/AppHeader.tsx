"use client";

import { useRouter } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";

export default function AppHeader() {
  const router = useRouter();
  const { isSignedIn, user } = useUser();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* LOGO */}
        <div
          onClick={() => router.push("/")}
          className="font-bold text-lg cursor-pointer select-none"
        >
          Deep<span className="text-blue-500">Tone</span>
        </div>

        {/* RIGHT SIDE */}
        {!isSignedIn ? (
          <button
            onClick={() => router.push("/sign-in")}
            className="text-sm font-medium text-slate-300 hover:text-white transition"
          >
            Inloggen
          </button>
        ) : (
          <div className="flex items-center gap-3">
            {/* Naam (optioneel, subtiel) */}
            <span className="hidden sm:block text-sm text-slate-300">
              {user?.firstName ?? "Account"}
            </span>

            {/* Clerk Avatar + Menu */}
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9",
                },
              }}
              afterSignOutUrl="/"
            />
          </div>
        )}
      </div>
    </header>
  );
}
