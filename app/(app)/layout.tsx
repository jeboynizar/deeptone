"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Sidebar from "@/components/Sidebar";

import GlowWrapper from "@/components/GlowWrapper";
import { LanguageProvider } from "@/components/LanguageProvider";
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  RedirectToSignIn,
} from "@clerk/nextjs";

export const dynamic = "force-dynamic";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/sign-in");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-slate-400">Laden...</p>
      </div>
    );
  }

  if (!isSignedIn) {
    return null;
  }

  return (
    <ClerkProvider>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>

      <SignedIn>
        <LanguageProvider>
          <div className="min-h-screen flex bg-slate-950 text-slate-100">
            <Sidebar />

            <GlowWrapper>
              <div className="flex-1 relative">
                <div className="px-10 py-8 max-w-6xl mx-auto">
                  {children}
                </div>
              </div>
            </GlowWrapper>
          </div>
        </LanguageProvider>
      </SignedIn>
    </ClerkProvider>
  );
}
