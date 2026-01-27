"use client";

import { useEffect, useState } from "react";
import { Copy, Trash, ArrowRight } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import {
  getDashboard,
  clearDashboard,
  type DashboardItem,
} from "@/lib/dashboard";

const TOOL_COLORS: Record<string, string> = {
  rewrite: "border-purple-500/40 bg-purple-600/10",
  flirt: "border-pink-500/40 bg-pink-600/10",
  strategie: "border-emerald-500/40 bg-emerald-600/10",
  toxicity: "border-red-500/40 bg-red-600/10",
  timeline: "border-indigo-500/40 bg-indigo-600/10",
  tone: "border-blue-500/40 bg-blue-600/10",
};

export default function DashboardPage() {
  const [items, setItems] = useState<DashboardItem[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const { user } = useUser();
  const router = useRouter();
  const firstName = user?.firstName || user?.username || "vriend";

  useEffect(() => {
    setItems(getDashboard());

    // 🔍 iOS install detectie (keihard)
    const ua = navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua);
    const isStandalone =
      (navigator as any).standalone === true ||
      window.matchMedia("(display-mode: standalone)").matches;

    if (isIos && !isStandalone) {
      setShowIosHint(true);
    }
  }, []);

  function copy(text: string, id: string) {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  }

  function clearAll() {
    clearDashboard();
    setItems([]);
  }

  function openItem(item: DashboardItem) {
    sessionStorage.setItem("deeptone_input", item.text);
    sessionStorage.removeItem("deeptone_autorun");
    router.push(`/${item.tool}`);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-black to-black px-6 py-10 text-white">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Welkom terug, {firstName}</p>
            <h1 className="text-4xl font-extrabold">Jouw dashboard</h1>
            <p className="text-slate-400 mt-1">Alles wat je hebt opgeslagen, op één plek.</p>
          </div>

          {items.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-2 text-sm text-red-300 hover:text-white px-3 py-2 rounded-xl border border-red-500/30 bg-red-500/10"
            >
              <Trash size={16} />
              Wis alles
            </button>
          )}
        </div>

        {showIosHint && (
          <div className="mb-6 rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-4 text-slate-200">
            <p className="font-semibold mb-1">Voeg toe aan beginscherm</p>
            <p className="text-sm text-slate-400">
              Tik op <span className="font-medium text-white">Delen</span> →
              <span className="font-medium text-white"> Zet op beginscherm</span>
            </p>
          </div>
        )}

        {items.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-10 text-center text-slate-400">
            Nog geen resultaten opgeslagen.
          </div>
        )}

        <div className="space-y-4 mt-6">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-5 backdrop-blur bg-slate-950/60 ${TOOL_COLORS[item.tool]}`}
            >
              <div className="flex items-center justify-between mb-3 gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">{item.tool}</p>
                  <p className="font-semibold text-white">{item.label}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openItem(item)}
                    className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900/70 hover:bg-slate-800 text-slate-100"
                  >
                    <ArrowRight size={14} /> Open
                  </button>
                  <button
                    onClick={() => copy(item.text, item.id)}
                    className="flex items-center gap-2 text-sm text-slate-200 hover:text-white"
                  >
                    <Copy size={16} />
                    {copied === item.id ? "Gekopieerd" : "Kopieer"}
                  </button>
                </div>
              </div>

              <p className="whitespace-pre-line text-white leading-relaxed">{item.text}</p>

              {item.meta && <p className="mt-3 text-sm text-slate-300 italic">{item.meta}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
