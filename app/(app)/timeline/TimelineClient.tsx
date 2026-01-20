"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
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

  const canRun =
    mode === "per_person"
      ? other.trim().length > 5 && you.trim().length > 5
      : summary.trim().length > 10;

  async function runTimeline() {
    if (!canRun) {
      setError("Geef iets meer context voor een goede analyse");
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
            ? { mode, other, you }
            : { mode, summary }
        ),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Analyse mislukt");
        return;
      }

      setResult(data.result);
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <Link href="/dashboard" className="text-indigo-400 text-sm font-semibold">
            ← Terug
          </Link>
          <h1 className="text-4xl font-extrabold text-white mt-2">
            Timeline
          </h1>
          <p className="text-slate-300 text-lg">
            Zie patronen, timing en waar dit naartoe beweegt
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            {/* MODE SWITCH */}
            <div className="flex gap-2">
              <button
                onClick={() => setMode("per_person")}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  mode === "per_person"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-800 text-slate-300"
                }`}
              >
                Per persoon
              </button>
              <button
                onClick={() => setMode("summary")}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  mode === "summary"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-800 text-slate-300"
                }`}
              >
                Samenvatting
              </button>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
              {mode === "per_person" ? (
                <>
                  <textarea
                    className="w-full h-28 bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white resize-none"
                    placeholder="Berichten van de ander"
                    value={other}
                    onChange={(e) => setOther(e.target.value)}
                  />
                  <textarea
                    className="w-full h-28 bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white resize-none"
                    placeholder="Jouw berichten"
                    value={you}
                    onChange={(e) => setYou(e.target.value)}
                  />
                </>
              ) : (
                <textarea
                  className="w-full h-40 bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white resize-none"
                  placeholder="Korte samenvatting van wat er speelt"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              )}
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-200">
                {error}
              </div>
            )}

            <button
              onClick={runTimeline}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-4 rounded-lg font-bold flex justify-center gap-2"
            >
              {loading ? "Analyseert…" : <>Analyseer <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex items-center justify-center border border-slate-700 rounded-xl p-6 text-slate-400 text-center">
                Vul de input in om te zien waar dit naartoe beweegt
              </div>
            )}

            {result && (
              <>
                <Block title="🔁 Het patroon">
                  {result.pattern}
                </Block>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Block title="➡️ Richting">
                    {result.direction}
                  </Block>
                  <Block title="⚖️ Machtsverhouding">
                    {result.power_shift}
                  </Block>
                </div>

                <Block title="⏱ Beslissend moment">
                  {result.key_moment}
                </Block>

                <Block title="🔮 Waar dit naartoe gaat">
                  {result.what_this_leads_to}
                </Block>

                <div className="bg-indigo-600/20 border border-indigo-500 rounded-xl p-8">
                  <h3 className="text-indigo-300 font-bold text-sm uppercase mb-3">
                    Beste zet nu
                  </h3>
                  <p className="whitespace-pre-line text-lg text-white font-semibold">
                    {result.best_move_now}
                  </p>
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
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
      <h3 className="text-slate-300 font-bold text-sm uppercase mb-3">
        {title}
      </h3>
      <p className="whitespace-pre-line text-lg text-white leading-relaxed">
        {children}
      </p>
    </div>
  );
}
