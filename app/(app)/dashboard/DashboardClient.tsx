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
    if (stored) {
      const all = JSON.parse(stored);
      setItems(all.slice(0, 5));
    }
  }, []);

  function removeConversation(id: string) {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);

    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      const all = JSON.parse(stored);
      const newAll = all.filter((i: any) => i.id !== id);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newAll));
    }
  }

  return (
    <PageShell
      title="Dashboard"
      subtitle="Je recente analyses"
    >
      {/* EMPTY STATE */}
      {items.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-8 text-center">
          <p className="text-lg font-semibold mb-2">
            Nog geen analyses
          </p>
          <p className="text-sm text-slate-400 mb-6">
            Analyzer is je startpunt. Die kiest de beste volgende tool voor je.
          </p>

          <Link
            href="/analyze"
            className="inline-block px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold transition"
          >
            Start Analyzer
          </Link>
        </div>
      )}

      {/* LIST */}
      {items.length > 0 && (
        <div className="space-y-3">
          {items.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 md:p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between hover:border-slate-700 transition"
            >
              {/* LEFT */}
              <div className="space-y-1 flex-1">
                <div className="text-sm font-semibold text-slate-200">
                  {toolLabel(c.tool)}
                </div>
                <div className="text-xs text-slate-400 line-clamp-2">
                  {c.input}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {new Date(c.time).toLocaleDateString("nl-NL")}
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-col sm:flex-row gap-2">
                <Link
                  href={`${ROUTES[c.tool]}?resume=${c.id}`}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-center transition"
                >
                  Verdergaan
                </Link>

                <button
                  onClick={() => removeConversation(c.id)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition"
                >
                  Verwijderen
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </PageShell>
  );
}
