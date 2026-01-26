"use client";

import { useState } from "react";
import { ArrowRight, Copy, Check, HelpCircle } from "lucide-react";
import Link from "next/link";

import { saveToDashboard } from "@/lib/dashboard";
import type { ToxicityResult } from "@/lib/results";

export default function ToxicityClient() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ToxicityResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);



  async function runToxicity() {
    if (!text.trim()) {
      setError("Plak een bericht om te analyseren");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/toxicity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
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

  function copyAndSave() {
    if (!result) return;

    navigator.clipboard.writeText(result.best_reply);
    setCopied(true);

    saveToDashboard({
      id: crypto.randomUUID(),
      tool: "toxicity",
      label: "Beste reactie",
      text: result.best_reply,
      meta: result.toxic_signals,
      createdAt: new Date().toISOString(),
    });

    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-black to-black px-6 py-10 text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* HEADER */}
        <div className="space-y-2">
          <Link href="/dashboard" className="text-red-300 text-sm font-semibold hover:text-white">
            ← Terug
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-extrabold">Toxicity</h1>
            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 hover:border-slate-500 transition"
              aria-label="Uitleg"
            >
              <HelpCircle size={18} />
            </button>
          </div>
          <p className="text-slate-300 text-lg">Zie wat er misgaat — en hoe je sterk blijft</p>

          {showHelp && (
            <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-200 space-y-2">
              <p className="font-semibold text-white">Hoe gebruik je Toxicity?</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>Plak het bericht/gesprek dat onveilig voelt.</li>
                <li>Je krijgt rode vlaggen, verborgen dynamiek en risico.</li>
                <li>Gebruik de beste reactie of sla hem op.</li>
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">Hun bericht</label>
              <textarea
                className="w-full h-40 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-red-500/40"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Plak het bericht of gesprek"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/60 bg-red-500/15 p-4 text-red-100">
                {error}
              </div>
            )}

            <button
              onClick={runToxicity}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-red-500 to-rose-500 py-4 font-bold flex justify-center gap-2 shadow-lg shadow-red-500/25 hover:brightness-110 transition disabled:opacity-60"
            >
              {loading ? "Analyseert…" : <>Analyseer <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur p-6 text-slate-400 text-center">
                Plak een bericht om inzicht te krijgen
              </div>
            )}

            {result && (
              <>
                <Block title="🚩 Wat hier misgaat">{result.toxic_signals}</Block>

                <Block title="🕳 Verborgen dynamiek">{result.hidden_dynamic}</Block>

                <Block title="⚠️ Risico als je dit negeert">{result.risk_if_you_ignore}</Block>

                <div className="rounded-2xl border border-red-500/50 bg-red-500/15 p-8">
                  <h3 className="text-red-200 font-bold text-sm uppercase mb-3">Beste reactie</h3>
                  <p className="whitespace-pre-line text-lg text-white leading-relaxed mb-6">
                    {result.best_reply}
                  </p>

                  <button
                    onClick={copyAndSave}
                    className="w-full bg-slate-800 hover:bg-slate-700 py-3 rounded-xl flex justify-center gap-2 transition"
                  >
                    {copied ? <Check /> : <Copy />}
                    {copied ? "Gekopieerd & opgeslagen" : "Gebruik deze reactie"}
                  </button>
                </div>

                <Block title="Waarom dit werkt">{result.why_this_works}</Block>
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
