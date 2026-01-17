import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import GlowWrapper from "@/components/GlowWrapper";
import { SignedIn, UserButton } from "@clerk/nextjs";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <GlowWrapper>
        <div className="flex-1 relative">
          <header className="absolute right-4 top-4">
            <SignedIn>
              <UserButton />
            </SignedIn>
          </header>

          <div className="p-6 max-w-6xl mx-auto">{children}</div>
        </div>
      </GlowWrapper>

      <MobileNav />
    </div>
  );
}
