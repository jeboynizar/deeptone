"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Copy, Check } from "lucide-react";
import Link from "next/link";

import { saveToDashboard } from "@/lib/dashboard";

type Answer = {
  label: string;
  text: string;
  why_this_works: string;
};

export default function RewriteClient() {
  const [text, setText] = useState("");
  const [intent, setIntent] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [error, setError] = useState("");

  // Prefill from previous tool (Analyzer etc.)
  useEffect(() => {
    const cached = sessionStorage.getItem("deeptone_input");
    if (cached && !text) {
      setText(cached);
    }
  }, [text]);

  async function runRewrite() {
    if (!text.trim() || !intent.trim()) {
      setError("Vul zowel het bericht als je intentie in");
      return;
    }

    setError("");
    setLoading(true);
    setAnswers([]);

    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, intent }),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Rewrite mislukt");
        return;
      }

      setAnswers(data.result.answers || []);
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  }

  function copyAndSave(a: Answer, index: number) {
    navigator.clipboard.writeText(a.text);
    setCopied(index);

    saveToDashboard({
      id: crypto.randomUUID(),
      tool: "rewrite",
      label: a.label,
      text: a.text,
      meta: a.why_this_works,
      createdAt: new Date().toISOString(),
    });

    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-black to-black px-6 py-10 text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* HEADER */}
        <div className="space-y-2">
          <Link href="/dashboard" className="text-purple-300 text-sm font-semibold hover:text-white">
            ← Terug
          </Link>
          <h1 className="text-4xl font-extrabold">Rewrite</h1>
          <p className="text-slate-300 text-lg">Kies hoe je reageert — zonder spanning of drama</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">Hun bericht</label>
              <textarea
                className="w-full h-32 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/40"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">Jouw intentie</label>
              <textarea
                className="w-full h-24 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/40"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/60 bg-red-500/15 p-4 text-red-100">
                {error}
              </div>
            )}

            <button
              onClick={runRewrite}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 py-4 font-bold flex justify-center gap-2 shadow-lg shadow-purple-500/25 hover:brightness-110 transition disabled:opacity-60"
            >
              {loading ? "Denkt…" : <>Maak antwoorden <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {answers.length === 0 && !loading && (
              <div className="h-full flex items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur p-6 text-slate-400 text-center">
                Vul beide velden in om meerdere antwoorden te krijgen
              </div>
            )}

            {answers.map((a, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-8"
              >
                <h3 className="text-slate-300 font-bold text-sm uppercase tracking-wider mb-4">
                  {a.label}
                </h3>

                <p className="whitespace-pre-line text-lg leading-relaxed text-white mb-6">
                  {a.text}
                </p>

                <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/15 p-5 mb-4">
                  <p className="text-emerald-50 whitespace-pre-line">{a.why_this_works}</p>
                </div>

                <button
                  onClick={() => copyAndSave(a, i)}
                  className="w-full bg-slate-800 hover:bg-slate-700 py-3 rounded-xl flex justify-center gap-2 transition"
                >
                  {copied === i ? <Check /> : <Copy />}
                  {copied === i ? "Gekopieerd & opgeslagen" : "Gebruik dit antwoord"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
