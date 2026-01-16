import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import GlowWrapper from "@/components/GlowWrapper";
import { SignedIn, UserButton } from "@clerk/nextjs";
export const dynamic = "force-dynamic";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100">
      {/* DESKTOP SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <GlowWrapper>
        <div className="flex-1 min-h-screen pb-20 md:pb-0 relative">
          {/* USER BUTTON */}
          <header className="absolute right-4 top-4 z-50">
            <SignedIn>
              <UserButton />
            </SignedIn>
          </header>

          <div className="px-4 py-6 md:px-10 md:py-8 max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </GlowWrapper>

      {/* MOBILE NAV */}
      <MobileNav />
    </div>
  );
}
