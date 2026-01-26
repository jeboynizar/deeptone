"use client";

import { useState } from "react";
import { ArrowRight, HelpCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Link from "next/link";

import { saveToDashboard } from "@/lib/dashboard";
import type { StrategieResult } from "@/lib/results";

export default function StrategieClient() {
  const [situation, setSituation] = useState("");
  const [result, setResult] = useState<StrategieResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const { lang, isEn } = useLanguage();

  const canRun = situation.trim().length > 5;

  async function runStrategie() {
    if (!canRun) {
      setError(isEn ? "Describe the situation a bit more" : "Beschrijf de situatie iets uitgebreider");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/strategie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation, language: lang }),
      });

      const data = await res.json();

      if (!data.ok) {
        setError(data.error || "Strategie mislukt");
        return;
      }

      setResult(data.result);

      // ✅ OPSLAAN IN DASHBOARD (HIER HOORT HET)
      saveToDashboard({
        id: crypto.randomUUID(),
        tool: "strategie",
        label: "Beste zet",
        text: data.result.bestMoveNow,
        meta: data.result.realDynamics,
        createdAt: new Date().toISOString(),
      });
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-black to-black px-6 py-10 text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* HEADER */}
        <div className="space-y-2">
          <Link href="/dashboard" className="text-emerald-300 text-sm font-semibold hover:text-white">
            ← {isEn ? "Back" : "Terug"}
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-extrabold">Strategie</h1>
            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 hover:border-slate-500 transition"
              aria-label="Uitleg"
            >
              <HelpCircle size={18} />
            </button>
          </div>
          <p className="text-slate-300 text-lg">
            {isEn ? "What’s smart — and what costs you position?" : "Wat is slim — en wat kost je positie?"}
          </p>

          {showHelp && (
            <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-200 space-y-2">
              <p className="font-semibold text-white">{isEn ? "How to use Strategie" : "Hoe gebruik je Strategie?"}</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>{isEn ? "Describe the situation factually, without emotion." : "Beschrijf de situatie feitelijk, zonder emotie."}</li>
                <li>{isEn ? "You’ll get dynamics, risk, and the best move now." : "Je krijgt dynamiek, risico en de beste zet nu."}</li>
                <li>{isEn ? "The best move is saved to your dashboard." : "Bewaar de beste zet automatisch op je dashboard."}</li>
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">{isEn ? "The situation" : "De situatie"}</label>
              <textarea
                className="w-full h-40 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                placeholder={isEn ? "Describe what’s happening, without emotion" : "Beschrijf wat er speelt, zonder emotie"}
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/60 bg-red-500/15 p-4 text-red-100">
                {error}
              </div>
            )}

            <button
              onClick={runStrategie}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 py-4 font-bold flex justify-center gap-2 shadow-lg shadow-emerald-500/25 hover:brightness-110 transition disabled:opacity-60"
            >
              {loading ? (isEn ? "Thinking…" : "Denkt…") : <>{isEn ? "Give strategy" : "Geef strategie"} <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur p-6 text-slate-400 text-center">
                {isEn ? "Describe the situation to get a clear strategy" : "Beschrijf de situatie om een duidelijke strategie te krijgen"}
              </div>
            )}

            {result && (
              <>
                <Block title={isEn ? "🔍 What’s really going on" : "🔍 Wat er écht speelt"}>{result.realDynamics}</Block>

                <Block title={isEn ? "⚠️ Hidden risk" : "⚠️ Verborgen risico"}>{result.hiddenRisk}</Block>

                <div className="rounded-2xl border border-emerald-500/50 bg-emerald-500/15 p-8">
                  <h3 className="text-emerald-200 font-bold text-sm uppercase mb-3">{isEn ? "Best move now" : "Beste zet nu"}</h3>
                  <p className="whitespace-pre-line text-lg text-white font-semibold">{result.bestMoveNow}</p>
                </div>

                <Block title={isEn ? "❌ Don’t do" : "❌ Niet doen"}>{result.whatNotToDo}</Block>

                <Block title={isEn ? "⏱ Timing rule" : "⏱ Timingregel"}>{result.timingRule}</Block>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== HELPER ===== */

function Block({
  title,
  children,
}: {
  title: string;
  children: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-8">
      <h3 className="text-slate-300 font-bold text-sm uppercase mb-3">
        {title}
      </h3>
      <p className="whitespace-pre-line text-lg text-white leading-relaxed">
        {children}
      </p>
    </div>
  );
}
