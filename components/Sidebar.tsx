"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SignOutButton } from "@clerk/nextjs";

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const tools = [
    { href: "/dashboard", label: "Dashboard", icon: "📊" },
    { href: "/tools/analyze", label: "Analyze", icon: "🔍" },
    { href: "/tools/flirt", label: "Flirt", icon: "💬" },
    { href: "/tools/toxicity", label: "Toxicity", icon: "⚠️" },
    { href: "/tools/strategie", label: "Strategie", icon: "♟️" },
    { href: "/tools/timeline", label: "Timeline", icon: "📈" },
    { href: "/tools/rewrite", label: "Rewrite", icon: "✏️" },
    { href: "/tools/tone", label: "Tone", icon: "🎭" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* MOBILE TOGGLE */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setOpen(!open)}
          className="bg-slate-900 border border-slate-700 text-white p-2 rounded-lg hover:bg-slate-800"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static left-0 top-0 h-screen w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 z-40 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* LOGO */}
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-extrabold text-white">DeepTone</h1>
          <p className="text-slate-400 text-xs mt-1">Lees wat niet wordt gezegd</p>
        </div>

        {/* TOOLS */}
        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition ${
                isActive(tool.href)
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="text-xl">{tool.icon}</span>
              <span>{tool.label}</span>
            </Link>
          ))}
        </nav>

        {/* LOGOUT */}
        <div className="p-4 border-t border-slate-800">
          <SignOutButton redirectUrl="/sign-in">
            <button className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition">
              Uitloggen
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