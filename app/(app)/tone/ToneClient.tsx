"use client";

import { useState } from "react";
import { ArrowRight, Copy, Check, HelpCircle } from "lucide-react";
import Link from "next/link";
import { saveToDashboard } from "@/lib/dashboard";

const QUICK_TONES = [
  { label: "Zakelijk", value: "zakelijk en professioneel" },
  { label: "Zelfverzekerd", value: "zelfverzekerd en rustig" },
  { label: "Vriendelijk", value: "vriendelijk en open" },
  { label: "Grenzen", value: "duidelijk en grensstellend" },
  { label: "Speels", value: "licht speels en ontspannen" },
  { label: "Kort", value: "kort en direct" },
];

const quickTones = [
  "zakelijk en kort",
  "zelfverzekerd en rustig",
  "boos en stellig",
  "vriendelijk maar afstandelijk",
  "speels en licht",
  "formeel en respectvol",
];

export default function ToneClient() {
  const [text, setText] = useState("");
  const [customTone, setCustomTone] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  const canRun = text.trim().length > 3 && customTone.trim().length > 3;

  async function runTone() {
    if (!canRun) {
      setError("Vul zowel tekst als tone in");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/tone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, customTone }),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Tone wijziging mislukt");
        return;
      }

      setResult(data.result);
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  }

  function handleCopy() {
    if (!result) return;

    navigator.clipboard.writeText(result.tone_version);
    setCopied(true);

    saveToDashboard({
      id: crypto.randomUUID(),
      tool: "tone",
      label: result.tone_description ?? "Tone",
      text: result.tone_version,
      meta: "Tone Changer",
      createdAt: new Date().toISOString(),
    });

    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-black to-black px-6 py-10 text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* HEADER */}
        <div className="space-y-2">
          <Link href="/dashboard" className="text-blue-300 text-sm font-semibold hover:text-white">
            ← Terug
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-extrabold">Tone Changer</h1>
            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 hover:border-slate-500 transition"
              aria-label="Uitleg"
            >
              <HelpCircle size={18} />
            </button>
          </div>
          <p className="text-slate-300 text-lg">Zeg exact hetzelfde — maar laat het anders voelen</p>

          {showHelp && (
            <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-200 space-y-2">
              <p className="font-semibold text-white">Hoe gebruik je Tone?</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>Plak je originele tekst.</li>
                <li>Kies of typ de gewenste tone (bv. zakelijk, speels).</li>
                <li>Klik "Verander tone" en kopieer of sla op.</li>
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">Originele tekst</label>
              <textarea
                className="w-full h-32 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                placeholder="Typ of plak het bericht"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6 space-y-4">
              <label className="text-white font-semibold block">Gewenste tone</label>

              <input
                className="w-full bg-black/30 border border-slate-800 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                value={customTone}
                onChange={(e) => setCustomTone(e.target.value)}
                placeholder="bv. zakelijk, speels, streng"
              />

              <div className="grid grid-cols-2 gap-2">
                {QUICK_TONES.map((tone) => (
                  <button
                    key={tone.value}
                    onClick={() => setCustomTone(tone.value)}
                    className={`py-2 px-3 rounded-xl text-sm font-semibold transition ${
                      customTone === tone.value
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                        : "bg-slate-900/70 border border-slate-800 text-slate-200 hover:bg-slate-800"
                    }`}
                  >
                    {tone.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <p className="text-white font-semibold mb-3">Snelle keuzes</p>
              <div className="grid grid-cols-2 gap-2">
                {quickTones.map((tone) => (
                  <button
                    key={tone}
                    onClick={() => setCustomTone(tone)}
                    className={`py-2 px-3 rounded-xl text-sm font-semibold transition ${
                      customTone === tone
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                        : "bg-slate-900/70 border border-slate-800 text-slate-200 hover:bg-slate-800"
                    }`}
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/60 bg-red-500/15 p-4 text-red-100">
                {error}
              </div>
            )}

            <button
              onClick={runTone}
              disabled={loading || !canRun}
              className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 py-4 font-bold flex justify-center gap-2 shadow-lg shadow-blue-500/25 hover:brightness-110 transition disabled:opacity-60"
            >
              {loading ? "Denkt…" : <>Verander tone <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur p-6 text-slate-400 text-center">
                Kies een tone om het resultaat te zien
              </div>
            )}

            {result && (
              <>
                <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-8">
                  <h3 className="text-slate-300 font-bold text-sm uppercase mb-3">Nieuwe tone</h3>
                  <p className="text-white whitespace-pre-line leading-relaxed">{result.tone_version}</p>
                </div>

                <div className="rounded-2xl border border-blue-500/50 bg-blue-500/15 p-8">
                  <h3 className="text-blue-200 font-bold text-sm uppercase mb-3">Waarom dit werkt</h3>
                  <p className="text-white whitespace-pre-line leading-relaxed">{result.why_this_works}</p>
                </div>

                <div className="rounded-2xl border border-emerald-500/50 bg-emerald-500/15 p-8">
                  <h3 className="text-emerald-200 font-bold text-sm uppercase mb-3">Tip</h3>
                  <p className="text-white whitespace-pre-line leading-relaxed">{result.tip}</p>
                  <button
                    onClick={handleCopy}
                    className="mt-4 w-full bg-slate-800 hover:bg-slate-700 py-3 rounded-xl flex justify-center gap-2 transition"
                  >
                    {copied ? <Check /> : <Copy />}
                    {copied ? "Gekopieerd" : "Gebruik deze versie"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
