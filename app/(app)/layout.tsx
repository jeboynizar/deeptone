import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import GlowWrapper from "@/components/GlowWrapper";
import {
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
    <>
      {/* 🚫 NIET INGELOGD → DIRECT NAAR LOGIN */}
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>

      {/* ✅ INGELOGD → APP */}
      <SignedIn>
        <div className="min-h-screen flex bg-slate-950 text-slate-100">
          <Sidebar />

          <GlowWrapper>
            <div className="flex-1 min-h-screen pb-20 md:pb-0 relative">
              <header className="absolute right-4 top-4 z-50">
                <UserButton />
              </header>

              <div className="px-4 py-6 md:px-10 md:py-8 max-w-6xl mx-auto">
                {children}
              </div>
            </div>
          </GlowWrapper>

          <MobileNav />
        </div>
      </SignedIn>
    </>
  );
}
