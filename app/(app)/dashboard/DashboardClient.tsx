"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PageShell from "@/components/pageshell";

const STORAGE_KEY = "deeptone_conversations";

type Conversation = {
  id: string;
  tool: string;
  input: string;
  time: string;
};

const ROUTES: Record<string, string> = {
  Flirt: "/flirt",
  Rewrite: "/rewrite",
  Strategie: "/strategie",
  Timeline: "/timeline",
  Toxicity: "/toxicity",
};

function toolLabel(tool: string) {
  switch (tool) {
    case "Flirt":
      return "💖 Flirt / Rizz";
    case "Rewrite":
      return "✍️ Rewrite";
    case "Strategie":
      return "♟️ Strategie";
    case "Timeline":
      return "🕒 Timeline";
    case "Toxicity":
      return "☠️ Toxicity";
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

  function removeConversation(id: string) {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  return (
    <PageShell
      title="Dashboard"
      subtitle="Je recente analyses en gesprekken"
    >
      {/* EMPTY STATE */}
      {items.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-8 text-center">
          <p className="text-lg font-semibold mb-2">
            Nog geen analyses
          </p>
          <p className="text-sm text-slate-400 mb-4">
            Start via de Analyzer om hier inzichten terug te zien.
          </p>

          <Link
            href="/analyze"
            className="inline-block px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold"
          >
            Start Analyzer
          </Link>
        </div>
      )}

      {/* LIST */}
      <div className="mt-6 space-y-4">
        {items.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
          >
            {/* LEFT */}
            <div className="space-y-1 max-w-xl">
              <div className="text-sm font-semibold">
                {toolLabel(c.tool)}
              </div>
              <div className="text-xs text-slate-400 line-clamp-2">
                {c.input}
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
              <Link
                href={`${ROUTES[c.tool]}?resume=${c.id}`}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-center"
              >
                Verdergaan
              </Link>

              <button
                onClick={() => removeConversation(c.id)}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-400 hover:text-red-400 hover:bg-red-500/10"
              >
                Verwijderen
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
