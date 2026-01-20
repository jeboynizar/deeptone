"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { saveToDashboard } from "@/lib/dashboard";
import type { StrategieResult } from "@/lib/results";

export default function StrategieClient() {
  const [situation, setSituation] = useState("");
  const [result, setResult] = useState<StrategieResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canRun = situation.trim().length > 5;

  async function runStrategie() {
    if (!canRun) {
      setError("Beschrijf de situatie iets uitgebreider");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/strategie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-emerald-400 text-sm font-semibold"
          >
            ← Terug
          </Link>
          <h1 className="text-4xl font-extrabold text-white mt-2">
            Strategie
          </h1>
          <p className="text-slate-300 text-lg">
            Wat is slim — en wat kost je positie?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="text-white font-bold mb-2 block">
                De situatie
              </label>
              <textarea
                className="w-full h-40 bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white resize-none"
                placeholder="Beschrijf wat er speelt, zonder emotie"
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
              />
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-200">
                {error}
              </div>
            )}

            <button
              onClick={runStrategie}
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 py-4 rounded-lg font-bold flex justify-center gap-2"
            >
              {loading ? "Denkt…" : <>Geef strategie <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex items-center justify-center border border-slate-700 rounded-xl p-6 text-slate-400 text-center">
                Beschrijf de situatie om een duidelijke strategie te krijgen
              </div>
            )}

            {result && (
              <>
                <Block title="🔍 Wat er écht speelt">
                  {result.realDynamics}
                </Block>

                <Block title="⚠️ Verborgen risico">
                  {result.hiddenRisk}
                </Block>

                <div className="bg-emerald-600/20 border border-emerald-500 rounded-xl p-8">
                  <h3 className="text-emerald-300 font-bold text-sm uppercase mb-3">
                    Beste zet nu
                  </h3>
                  <p className="whitespace-pre-line text-lg text-white font-semibold">
                    {result.bestMoveNow}
                  </p>
                </div>

                <Block title="❌ Niet doen">
                  {result.whatNotToDo}
                </Block>

                <Block title="⏱ Timingregel">
                  {result.timingRule}
                </Block>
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
