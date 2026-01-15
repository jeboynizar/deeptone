"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainLinks } from "@/lib/navigation";

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950 border-t border-slate-800 md:hidden">
      <div className="flex justify-around">
        {mainLinks.slice(0, 5).map(({ href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 py-3 text-xs ${
                active ? "text-white" : "text-slate-400"
              }`}
            >
              <Icon size={20} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
