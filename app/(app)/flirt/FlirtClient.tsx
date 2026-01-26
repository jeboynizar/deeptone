"use client";

import { useState } from "react";
import { ArrowRight, Copy, Check, HelpCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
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
  const [showHelp, setShowHelp] = useState(false);
  const { lang, isEn } = useLanguage();


  async function runFlirt() {
    if (!text.trim()) {
      setError(isEn ? "Paste a message to respond to" : "Plak een bericht om te reageren");
      return;
    }

    setError("");
    setLoading(true);
    setAnswers([]);

    try {
      const res = await fetch("/api/flirt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, language: lang }),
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



  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-black to-black px-6 py-10 text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* HEADER */}
        <div className="space-y-2">
          <Link href="/dashboard" className="text-pink-300 text-sm font-semibold hover:text-white">
            ← {isEn ? "Back" : "Terug"}
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-extrabold">Flirt</h1>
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
            {isEn ? "Build tension — without being needy" : "Kies hoe je spanning opbouwt — zonder needy te worden"}
          </p>

          {showHelp && (
            <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-200 space-y-2">
              <p className="font-semibold text-white">{isEn ? "How to use Flirt" : "Hoe gebruik je Flirt?"}</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>{isEn ? "Paste the message you want to reply to." : "Plak het bericht waarop je wil reageren."}</li>
                <li>{isEn ? "Click Give rizz to get multiple options." : "Klik op \"Geef rizz\" om meerdere opties te krijgen."}</li>
                <li>{isEn ? "Copy the vibe that fits; save to dashboard if needed." : "Kopieer de vibe die past; sla op in je dashboard indien nodig."}</li>
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">{isEn ? "Their message" : "Hun bericht"}</label>
              <textarea
                className="w-full h-40 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-pink-500/40"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={isEn ? "What did they send?" : "Wat stuurde diegene?"}
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/60 bg-red-500/15 p-4 text-red-100">
                {error}
              </div>
            )}

            <button
              onClick={runFlirt}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 py-4 font-bold flex justify-center gap-2 shadow-lg shadow-pink-500/25 hover:brightness-110 transition disabled:opacity-60"
            >
              {loading ? (isEn ? "Thinking…" : "Denkt…") : <>{isEn ? "Give rizz" : "Geef rizz"} <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {answers.length === 0 && !loading && (
              <div className="h-full flex items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur p-6 text-slate-400 text-center">
                {isEn ? "Paste a message to get multiple replies" : "Plak een bericht om meerdere reacties te krijgen"}
              </div>
            )}

            {answers.map((a, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-8"
              >
                <h3 className="text-pink-200 font-bold text-sm uppercase tracking-wider mb-3">
                  {a.label}
                </h3>

                <p className="whitespace-pre-line text-lg leading-relaxed text-white mb-6">
                  {a.text}
                </p>

                <p className="text-sm text-slate-400 mb-4">{a.when_to_use}</p>

                <button
                  onClick={() => copy(a.text, i)}
                  className="w-full bg-slate-800 hover:bg-slate-700 py-3 rounded-xl flex justify-center gap-2 transition"
                >
                  {copied === i ? <Check /> : <Copy />}
                  {copied === i ? (isEn ? "Copied" : "Gekopieerd") : isEn ? "Copy this reply" : "Kopieer dit antwoord"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
