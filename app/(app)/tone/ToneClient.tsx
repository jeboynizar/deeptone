"use client";

import { useState } from "react";
import { ArrowRight, Copy, Check } from "lucide-react";
import Link from "next/link";
import { saveToDashboard } from "@/lib/dashboard";

export default function ToneClient() {
  const [text, setText] = useState("");
  const [customTone, setCustomTone] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const QUICK_TONES = [
  { label: "Zakelijk", value: "zakelijk en professioneel" },
  { label: "Zelfverzekerd", value: "zelfverzekerd en rustig" },
  { label: "Vriendelijk", value: "vriendelijk en open" },
  { label: "Grenzen", value: "duidelijk en grensstellend" },
  { label: "Speels", value: "licht speels en ontspannen" },
  { label: "Kort", value: "kort en direct" },
];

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
        body: JSON.stringify({
          text,
          customTone,
        }),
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
      label: result.tone_description,
      text: result.tone_version,
      meta: "Tone Changer",
      createdAt: new Date().toISOString(),
    });

    setTimeout(() => setCopied(false), 2000);
  }

  const quickTones = [
    "zakelijk en kort",
    "zelfverzekerd en rustig",
    "boos en stellig",
    "vriendelijk maar afstandelijk",
    "speels en licht",
    "formeel en respectvol",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <Link href="/dashboard" className="text-blue-400 text-sm font-semibold">
            ← Terug
          </Link>
          <h1 className="text-4xl font-extrabold text-white mt-2">
            Tone Changer
          </h1>
          <p className="text-slate-300 text-lg">
            Zeg exact hetzelfde — maar laat het anders voelen
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="text-white font-bold mb-2 block">
                Originele tekst
              </label>
              <textarea
                className="w-full h-32 bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white resize-none"
                placeholder="Typ of plak het bericht"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

           <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-4">
  <label className="text-white font-bold block">
    Gewenste tone
  </label>

  <input
    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white"
    value={customTone}
    onChange={(e) => setCustomTone(e.target.value)}
    placeholder="bv. zakelijk, speels, streng"
  />

  {/* QUICK TONES — PERFECT VOOR MOBIEL */}
  <div className="grid grid-cols-2 gap-2">
    {QUICK_TONES.map((tone) => (
      <button
        key={tone.value}
        onClick={() => setCustomTone(tone.value)}
        className={`py-2 px-3 rounded-lg text-sm font-semibold transition
          ${
            customTone === tone.value
              ? "bg-blue-600 text-white"
              : "bg-slate-700/50 text-slate-200 hover:bg-slate-700"
          }`}
      >
        {tone.label}
      </button>
    ))}
  </div>
</div>


            {/* QUICK TONES */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <p className="text-white font-bold mb-3">Snelle keuzes</p>
              <div className="grid grid-cols-2 gap-2">
                {quickTones.map((tone) => (
                  <button
                    key={tone}
                    onClick={() => setCustomTone(tone)}
                    className="bg-slate-700/50 hover:bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-sm text-white font-semibold"
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-200">
                {error}
              </div>
            )}

            <button
              onClick={runTone}
              disabled={loading || !canRun}
              className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg font-bold flex justify-center gap-2"
            >
              {loading ? "Denkt…" : <>Verander tone <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex items-center justify-center border border-slate-700 rounded-xl p-6 text-slate-400 text-center">
                Kies een tone om het resultaat te zien
              </div>
            )}

            {result && (
              <>
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
                  <h3 className="text-slate-300 font-bold text-sm uppercase mb-3">
                    Origineel
                  </h3>
                  <p className="text-white whitespace-pre-line">
                    {result.original}
                  </p>
                </div>

                <div className="bg-blue-600/20 border border-blue-500 rounded-xl p-8">
                  <h3 className="text-blue-200 font-bold text-sm uppercase mb-3">
                    Nieuwe tone
                  </h3>
                  <p className="text-white text-lg font-semibold whitespace-pre-line">
                    {result.tone_version}
                  </p>

                  <button
                    onClick={handleCopy}
                    className="mt-6 w-full bg-slate-700 hover:bg-slate-600 py-3 rounded-lg flex justify-center gap-2"
                  >
                    {copied ? <Check /> : <Copy />}
                    {copied ? "Opgeslagen & gekopieerd" : "Kopieer & bewaar"}
                  </button>
                </div>

                <div className="bg-green-500/20 border border-green-500 rounded-xl p-8">
                  <h3 className="text-green-200 font-bold text-sm uppercase mb-3">
                    Waarom dit werkt
                  </h3>
                  <p className="text-green-50 whitespace-pre-line">
                    {result.why_this_works}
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
