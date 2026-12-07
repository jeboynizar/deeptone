"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Copy, Check, HelpCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Link from "next/link";

import { saveToDashboard } from "@/lib/dashboard";
import { registerRun } from "@/lib/feedback";
import FeedbackModal from "@/components/FeedbackModal";

type Answer = {
  label: string;
  text: string;
  why_this_works: string;
};

export default function RewriteClient() {
  const [text, setText] = useState("");
  const [intent, setIntent] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [advice, setAdvice] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [showHelpInline, setShowHelpInline] = useState(false);
  const { lang, isEn } = useLanguage();

  const quickIntents = isEn
    ? [
        "I want to avoid conflict",
        "Keep it kind",
        "Be firm but polite",
        "Set a boundary",
        "Stay playful",
      ]
    : [
        "Ik wil geen ruzie",
        "Houd het vriendelijk",
        "Duidelijk maar beleefd",
        "Een grens stellen",
        "Speels blijven",
      ];

  // Prefill from previous tool (Analyzer etc.)
  useEffect(() => {
    const cached = sessionStorage.getItem("deeptone_input");
    if (cached && !text) {
      setText(cached);
    }
    // only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function runRewrite() {
    if (!text.trim() || !intent.trim()) {
      setError(isEn ? "Fill in both the message and your intent" : "Vul zowel het bericht als je intentie in");
      return;
    }

    setError("");
    setLoading(true);
    setAdvice("");
    setAnswers([]);

    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, intent, language: lang }),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Rewrite failed");
        return;
      }

      setAdvice(typeof data.result.advice === "string" ? data.result.advice : "");
      setAnswers(data.result.answers || []);

      // Show feedback prompt on the first run of the day
      if (registerRun()) {
        setShowFeedback(true);
      }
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
            ← {isEn ? "Back" : "Terug"}
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-extrabold">Rewrite</h1>
            <button
              type="button"
              onClick={() => setShowHelpInline((v) => !v)}
              className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 hover:border-slate-500 transition"
              aria-label="Uitleg"
            >
              <HelpCircle size={18} />
            </button>
          </div>
          <p className="text-slate-300 text-lg">
            {isEn ? "Pick your reply — without drama" : "Kies hoe je reageert — zonder spanning of drama"}
          </p>

          {showHelpInline && (
            <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-200 space-y-2">
              <p className="font-semibold text-white">
                {isEn ? "How to use Rewrite" : "Hoe gebruik je Rewrite?"}
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>{isEn ? "Paste the message you received (their text)." : "Plak bovenin het bericht dat je ontving (hun bericht)."}</li>
                <li>{isEn ? "Write your intent: what do you want to achieve?" : "Schrijf kort je intentie: wat wil jij bereiken met je antwoord?"}</li>
                <li>{isEn ? "Click Make answers and pick the one that fits." : "Druk op \"Maak antwoorden\" en kies het voorstel dat past."}</li>
                <li>{isEn ? "Copy or save the chosen answer to your dashboard." : "Je kunt het gekozen antwoord kopiëren én opslaan op je dashboard."}</li>
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">
                {isEn ? "Their message" : "Hun bericht"}
              </label>
              <textarea
                className="w-full h-32 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/40"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={isEn ? "Paste the incoming message" : undefined}
              />
            </div>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">
                {isEn ? "Your intent" : "Jouw intentie"}
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {quickIntents.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setIntent(q)}
                    className="px-3 py-1.5 rounded-full border border-slate-700 text-slate-100 text-xs hover:border-slate-500 hover:text-white transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <textarea
                className="w-full h-24 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/40"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                placeholder={isEn ? "What do you want to achieve?" : undefined}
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
              {loading ? (isEn ? "Thinking…" : "Denkt…") : <>{isEn ? "Generate replies" : "Maak antwoorden"} <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {answers.length === 0 && !loading && (
              <div className="h-full flex items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur p-6 text-slate-400 text-center">
                {isEn ? "Fill both fields to get multiple answers" : "Vul beide velden in om meerdere antwoorden te krijgen"}
              </div>
            )}

            {advice && (
              <div className="rounded-2xl border border-purple-500/60 bg-purple-500/10 backdrop-blur p-6">
                <h3 className="text-purple-200 font-bold text-sm uppercase tracking-wider mb-2">
                  {isEn ? "Advice" : "Advies"}
                </h3>
                <p className="text-white leading-relaxed whitespace-pre-line">{advice}</p>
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
                  {copied === i
                    ? isEn ? "Copied & saved" : "Gekopieerd & opgeslagen"
                    : isEn ? "Use this reply" : "Gebruik dit antwoord"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {showFeedback && (
          <FeedbackModal tool="rewrite" onClose={() => setShowFeedback(false)} />
        )}
      </div>
    </div>
  );
}
