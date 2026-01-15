    "use client";

import { useUser } from "@clerk/nextjs";
import { LoginCard } from "@/components/LoginCard";

export default function RequireAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400 text-sm">Laden…</p>
      </div>
    );
  }

  if (!isSignedIn) {
    return <LoginCard />;
  }

  return <>{children}</>;
}
