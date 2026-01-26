"use client";

import { useState } from "react";
import { ArrowRight, HelpCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Link from "next/link";
import { saveToDashboard } from "@/lib/dashboard";

import type { TimelineResult } from "@/lib/results";

export default function TimelineClient() {
  const [mode, setMode] = useState<"per_person" | "summary">("per_person");
  const [other, setOther] = useState("");
  const [you, setYou] = useState("");
  const [summary, setSummary] = useState("");
  const [result, setResult] = useState<TimelineResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const { lang, isEn } = useLanguage();

  const canRun =
    mode === "per_person"
      ? other.trim().length > 5 && you.trim().length > 5
      : summary.trim().length > 10;

  async function runTimeline() {
    if (!canRun) {
      setError(isEn ? "Add a bit more context for a solid analysis" : "Geef iets meer context voor een goede analyse");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/timeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "per_person"
            ? { mode, other, you, language: lang }
            : { mode, summary, language: lang }
        ),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Analyse mislukt");
        return;
      }

      setResult(data.result);

      // optioneel opslaan? alleen bij succes
      saveToDashboard({
        id: crypto.randomUUID(),
        tool: "timeline",
        label: "Patroon",
        text: data.result?.pattern,
        meta: data.result?.best_move_now,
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
          <Link href="/dashboard" className="text-indigo-300 text-sm font-semibold hover:text-white">
            ← {isEn ? "Back" : "Terug"}
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-extrabold">Timeline</h1>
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
            {isEn ? "See patterns, timing, and where this goes" : "Zie patronen, timing en waar dit naartoe beweegt"}
          </p>

          {showHelp && (
            <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-200 space-y-2">
              <p className="font-semibold text-white">{isEn ? "How to use Timeline" : "Hoe gebruik je Timeline?"}</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>{isEn ? "Choose mode: per person (you & other) or summary." : "Kies modus: per persoon (jij & ander) of samenvatting."}</li>
                <li>{isEn ? "Provide enough context for patterns to appear." : "Geef voldoende context zodat patronen zichtbaar zijn."}</li>
                <li>{isEn ? "You get pattern, direction, power shift, and best move." : "Je krijgt patroon, richting, machtsverschuiving en beste zet."}</li>
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="flex gap-2">
              <button
                onClick={() => setMode("per_person")}
                className={`px-4 py-2 rounded-xl font-semibold transition ${
                  mode === "per_person"
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-slate-900/70 border border-slate-800 text-slate-300"
                }`}
              >
                {isEn ? "Per person" : "Per persoon"}
              </button>
              <button
                onClick={() => setMode("summary")}
                className={`px-4 py-2 rounded-xl font-semibold transition ${
                  mode === "summary"
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-slate-900/70 border border-slate-800 text-slate-300"
                }`}
              >
                {isEn ? "Summary" : "Samenvatting"}
              </button>
            </div>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6 space-y-4">
              {mode === "per_person" ? (
                <>
                  <textarea
                    className="w-full h-28 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    placeholder={isEn ? "Messages from the other person" : "Berichten van de ander"}
                    value={other}
                    onChange={(e) => setOther(e.target.value)}
                  />
                  <textarea
                    className="w-full h-28 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                    placeholder={isEn ? "Your messages" : "Jouw berichten"}
                    value={you}
                    onChange={(e) => setYou(e.target.value)}
                  />
                </>
              ) : (
                <textarea
                  className="w-full h-40 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  placeholder={isEn ? "Short summary of what’s happening" : "Korte samenvatting van wat er speelt"}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              )}
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/60 bg-red-500/15 p-4 text-red-100">
                {error}
              </div>
            )}

            <button
              onClick={runTimeline}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 py-4 font-bold flex justify-center gap-2 shadow-lg shadow-indigo-500/25 hover:brightness-110 transition disabled:opacity-60"
            >
              {loading ? (isEn ? "Analyzing…" : "Analyseert…") : <>{isEn ? "Analyze" : "Analyseer"} <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur p-6 text-slate-400 text-center">
                {isEn ? "Fill the input to see where this is heading" : "Vul de input in om te zien waar dit naartoe beweegt"}
              </div>
            )}

            {result && (
              <>
                <Block title={isEn ? "🔁 The pattern" : "🔁 Het patroon"}>{result.pattern}</Block>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Block title={isEn ? "➡️ Direction" : "➡️ Richting"}>{result.direction}</Block>
                  <Block title={isEn ? "📊 Power shift" : "📊 Machtsverschuiving"}>{result.power_shift}</Block>
                </div>

                <Block title={isEn ? "⏱ Key moment" : "⏱ Beslissend moment"}>{result.key_moment}</Block>

                <Block title={isEn ? "🔮 Where this leads" : "🔮 Waar dit naartoe gaat"}>{result.what_this_leads_to}</Block>

                <div className="rounded-2xl border border-indigo-500/50 bg-indigo-500/15 p-8">
                  <h3 className="text-indigo-200 font-bold text-sm uppercase mb-3">{isEn ? "Best move now" : "Beste zet nu"}</h3>
                  <p className="whitespace-pre-line text-lg text-white leading-relaxed">{result.best_move_now}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ====== HELPER ====== */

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
