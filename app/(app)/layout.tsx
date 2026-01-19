"use client";

export const dynamic = "force-dynamic";

import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import GlowWrapper from "@/components/GlowWrapper";
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  RedirectToSignIn,
  UserButton,
} from "@clerk/nextjs";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>

      <SignedIn>
        <div className="min-h-screen flex bg-slate-950 text-slate-100">
          <Sidebar />

          <GlowWrapper>
            <div className="flex-1 relative">
              <header className="absolute right-4 top-4 z-50">
                <UserButton />
              </header>

              <div className="px-10 py-8 max-w-6xl mx-auto">
                {children}
              </div>
            </div>
          </GlowWrapper>

          <MobileNav />
        </div>
      </SignedIn>
    </ClerkProvider>
  );
}
