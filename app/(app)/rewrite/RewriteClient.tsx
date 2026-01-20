"use client";

import { useState } from "react";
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="text-purple-400 text-sm font-semibold"
          >
            ← Terug
          </Link>
          <h1 className="text-4xl font-extrabold text-white mt-2">
            Rewrite
          </h1>
          <p className="text-slate-300 text-lg">
            Kies hoe je reageert — zonder spanning of drama
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="text-white font-bold mb-2 block">
                Hun bericht
              </label>
              <textarea
                className="w-full h-32 bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white resize-none"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="text-white font-bold mb-2 block">
                Jouw intentie
              </label>
              <textarea
                className="w-full h-24 bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white resize-none"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
              />
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-200">
                {error}
              </div>
            )}

            <button
              onClick={runRewrite}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-lg font-bold flex justify-center gap-2"
            >
              {loading ? "Denkt…" : <>Maak antwoorden <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {answers.length === 0 && !loading && (
              <div className="h-full flex items-center justify-center border border-slate-700 rounded-xl p-6 text-slate-400 text-center">
                Vul beide velden in om meerdere antwoorden te krijgen
              </div>
            )}

            {answers.map((a, i) => (
              <div
                key={i}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-8"
              >
                <h3 className="text-slate-300 font-bold text-sm uppercase tracking-wider mb-4">
                  {a.label}
                </h3>

                <p className="whitespace-pre-line text-lg leading-relaxed text-white mb-6">
                  {a.text}
                </p>

                <div className="bg-green-500/20 border border-green-500 rounded-xl p-5 mb-4">
                  <p className="text-green-50 whitespace-pre-line">
                    {a.why_this_works}
                  </p>
                </div>

                <button
                  onClick={() => copyAndSave(a, i)}
                  className="w-full bg-slate-700 hover:bg-slate-600 py-3 rounded-lg flex justify-center gap-2"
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
