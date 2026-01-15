"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import {
  Home, MessageSquare, Heart, Shield, Clock, Lightbulb, Pen, Bot, CreditCard, Settings
} from "lucide-react";
import { mainLinks } from "@/lib/navigation";


const links = mainLinks;

const bottom = [{ label: "Settings", href: "/settings", icon: Settings }];

function PlanBadge() {
  const { user, isLoaded } = useUser();
  if (!isLoaded) return null;

  const plan = (user?.publicMetadata?.plan as string) ?? "free";
  const cls =
    plan === "ultra" ? "bg-yellow-400 text-black" :
    plan === "pro" ? "bg-purple-600 text-white" :
    "bg-slate-700 text-slate-200";

  return <span className={`text-[10px] px-2 py-1 rounded-full ${cls}`}>{plan.toUpperCase()}</span>;
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 shrink-0 bg-slate-950 border-r border-slate-800 hidden md:flex flex-col">
      <div className="px-6 py-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#6c47ff]/20 border border-[#6c47ff]/40 grid place-items-center font-black">
          D
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-lg font-semibold">DeepTone</h1>
            <PlanBadge />
          </div>
          <p className="text-xs text-slate-400">Lees wat niet wordt gezegd</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition
                ${active ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white"}
              `}
            >
              <Icon size={18} className={active ? "text-white" : "text-slate-400"} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 px-3 py-4 space-y-1">
        {bottom.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition
                ${active ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-900 hover:text-white"}
              `}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
