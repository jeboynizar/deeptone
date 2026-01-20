"use client";

import { useState } from "react";
import { ArrowRight, Copy, Check } from "lucide-react";
import Link from "next/link";
import { saveToDashboard } from "@/lib/dashboard";
import type { DashboardItem } from "@/lib/dashboard";
import type { FlirtResult } from "@/lib/results";



type FlirtAnswer = {
  label: string;
  text: string;
  when_to_use: string;
};

export default function FlirtClient() {
  const [text, setText] = useState("");
  const [answers, setAnswers] = useState<FlirtAnswer[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [data, setData] = useState<FlirtResult | null>(null);


  async function runFlirt() {
    if (!text.trim()) {
      setError("Plak een bericht om te reageren");
      return;
    }

    setError("");
    setLoading(true);
    setAnswers([]);

    try {
      const res = await fetch("/api/flirt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Flirt mislukt");
        return;
      }

      setAnswers(data.result.answers || []);
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  }

  function copy(text: string, index: number) {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  }
  <button
  onClick={() => {
    if (!data) return;

    saveToDashboard({
      id: crypto.randomUUID(),
      tool: "flirt",
      label: "Bold",
      text: data.reply_bold,
      meta: data.why_this_works,
      createdAt: new Date().toISOString(),
    });
  }}
>
  Gebruik bold
</button>



  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <Link href="/dashboard" className="text-pink-400 text-sm font-semibold">
            ← Terug
          </Link>
          <h1 className="text-4xl font-extrabold text-white mt-2">
            Flirt
          </h1>
          <p className="text-slate-300 text-lg">
            Kies hoe je spanning opbouwt — zonder needy te worden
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
                className="w-full h-40 bg-slate-700/50 border border-slate-600 rounded-lg p-4 text-white resize-none"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Wat stuurde diegene?"
              />
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-200">
                {error}
              </div>
            )}

            <button
              onClick={runFlirt}
              disabled={loading}
              className="w-full bg-pink-600 hover:bg-pink-700 py-4 rounded-lg font-bold flex justify-center gap-2"
            >
              {loading ? "Denkt…" : <>Geef rizz <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {answers.length === 0 && !loading && (
              <div className="h-full flex items-center justify-center border border-slate-700 rounded-xl p-6 text-slate-400 text-center">
                Plak een bericht om meerdere reacties te krijgen
              </div>
            )}

            {answers.map((a, i) => (
              <div
                key={i}
                className="bg-slate-800/50 border border-slate-700 rounded-xl p-8"
              >
                <h3 className="text-pink-300 font-bold text-sm uppercase tracking-wider mb-3">
                  {a.label}
                </h3>

                <p className="whitespace-pre-line text-lg leading-relaxed text-white mb-6">
                  {a.text}
                </p>

                <p className="text-sm text-slate-400 mb-4">
                  {a.when_to_use}
                </p>

                <button
                  onClick={() => copy(a.text, i)}
                  className="w-full bg-slate-700 hover:bg-slate-600 py-3 rounded-lg flex justify-center gap-2"
                >
                  {copied === i ? <Check /> : <Copy />}
                  {copied === i ? "Gekopieerd" : "Kopieer dit antwoord"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
