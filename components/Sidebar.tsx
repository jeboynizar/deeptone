"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SignOutButton, UserButton } from "@clerk/nextjs";

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const tools = [
    { href: "/dashboard", label: "Home", icon: "🏠" },
    { href: "/analyze", label: "Analyze", icon: "🔍" },
    { href: "/flirt", label: "Flirt", icon: "💬" },
    { href: "/toxicity", label: "Toxicity", icon: "⚠️" },
    { href: "/strategie", label: "Strategy", icon: "♟️" },
    { href: "/timeline", label: "Timeline", icon: "📈" },
    { href: "/rewrite", label: "Rewrite", icon: "✏️" },
    { href: "/tone", label: "Tone", icon: "🎭" },
  ];


  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* MOBILE TOGGLE */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setOpen(!open)}
          className="bg-black/70 backdrop-blur border border-slate-800 text-white p-2 rounded-xl hover:border-slate-600 shadow-lg shadow-black/30"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-950 via-black to-slate-950 border-r border-slate-800/80 backdrop-blur-xl transition-transform duration-300 z-40 shadow-[0_20px_60px_rgba(0,0,0,0.45)] ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* LOGO */}
        <div className="p-6 border-b border-slate-800/80">
          <div className="flex items-center gap-3 justify-between">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-indigo-500 to-sky-400 text-black font-bold shadow-lg shadow-blue-500/35">
              DT
            </span>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl font-extrabold text-white tracking-tight">DeepTone</h1>
              <p className="text-slate-400 text-xs mt-0.5">Read what’s unsaid</p>
            </div>
            <UserButton afterSignOutUrl="/sign-in" appearance={{ elements: { userButtonAvatarBox: "w-9 h-9", userButtonOuterIdentifier: "hidden" } }} />
          </div>
        </div>

        {/* TOOLS */}
        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition ${
                isActive(tool.href)
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30 border border-blue-400/20"
                  : "text-slate-200 border border-transparent hover:border-slate-700 hover:bg-slate-900/70"
              }`}
            >
              <span className="text-xl">{tool.icon}</span>
              <span>{tool.label}</span>
            </Link>
          ))}
        </nav>

        {/* LOGOUT */}
        <div className="p-4 border-t border-slate-800/80">
          <SignOutButton redirectUrl="/sign-in">
            <button className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition shadow-lg shadow-red-600/25">
              Sign out
            </button>
          </SignOutButton>
        </div>
      </aside>

      {/* OVERLAY (mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}