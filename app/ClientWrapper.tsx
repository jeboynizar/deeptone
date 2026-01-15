"use client";

import { usePathname } from "next/navigation";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const hideLayout = ["/sign-in", "/sign-up"].some(route =>
    pathname.startsWith(route)
  );

  if (hideLayout) {
    return <div className="min-h-screen">{children}</div>;
  }

  return <>{children}</>;
}
