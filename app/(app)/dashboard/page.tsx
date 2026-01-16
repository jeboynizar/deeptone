"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PageShell from "@/components/pageshell";

export const dynamic = "force-dynamic";


const STORAGE_KEY = "deeptone_conversations";

type Conversation = {
  id: string;
  tool: string;
  input: string;
  time: string;
};

const TOOL_ROUTES: Record<string, string> = {
  Flirt: "/flirt",
  Rewrite: "/rewrite",
  Strategie: "/strategie",
  Timeline: "/timeline",
  Toxicity: "/toxicity",
};
const ROUTES = TOOL_ROUTES;

function toolLabel(tool: string) {
  switch (tool) {
    case "Flirt":
      return "💖 Flirt / Rizz";
    case "Rewrite":
      return "✍️ Rewrite";
    case "Strategie":
      return "♟️ Strategie";
    case "Toxicity":
      return "☠️ Toxicity";
    case "Timeline":
      return "🕒 Timeline";
    default:
      return tool;
  }
}

export default function DashboardPage() {
  const [items, setItems] = useState<Conversation[]>([]);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) setItems(JSON.parse(stored));
  }, []);

  function endConversation(id: string) {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  return (
    <PageShell
      title="Dashboard"
      subtitle="Je recente gesprekken en analyses"
      
    >
      <button
  onClick={() => {
    localStorage.removeItem("deeptone_disclaimer");
    window.location.href = "/";
  }}
  className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm"
>
  Reset startpagina
</button>

      {/* EMPTY STATE */}
      {items.length === 0 && (
        <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-8 text-center">
          <p className="text-lg font-semibold mb-2">
            Nog geen gesprekken
          </p>
          <p className="text-sm text-slate-400">
            Start via de Analyzer om hier gesprekken terug te zien.
          </p>
        </div>
      )}

      {/* LIST */}
      <div className="space-y-4">
        {items.map((c) => (
          <div
            key={c.id}
            className="bg-slate-950/50 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            {/* LEFT */}
            <div className="space-y-1">
              <div className="text-sm font-semibold">
                {toolLabel(c.tool)}
              </div>
              <div className="text-xs text-slate-400 line-clamp-2">
                {c.input}
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">
              <Link
                href={`${ROUTES[c.tool]}?resume=${c.id}`}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold"
              >
                Hervatten
              </Link>

              <button
                onClick={() => endConversation(c.id)}
                className="px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-semibold"
              >
                Beëindigen
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
