"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Copy, Check, HelpCircle, MessageSquare } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Link from "next/link";
import { saveToDashboard } from "@/lib/dashboard";



type FlirtAnswer = {
  label: string;
  text: string;
  when_to_use: string;
};

type Turn = {
  from: "them" | "you";
  text: string;
};

export default function FlirtClient() {
  const [incoming, setIncoming] = useState("");
  const [answers, setAnswers] = useState<FlirtAnswer[]>([]);
  const [advice, setAdvice] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [conversation, setConversation] = useState<Turn[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { lang, isEn } = useLanguage();
  const autoRunRef = useRef(false);

  // Prefill from Analyzer or previous turn
  useEffect(() => {
    const cached = sessionStorage.getItem("deeptone_input");
    if (cached) {
      setIncoming(cached);
      setConversation([{ from: "them", text: cached }]);
    }

    const autorun = sessionStorage.getItem("deeptone_autorun");
    if (autorun === "flirt" && cached && !autoRunRef.current) {
      autoRunRef.current = true;
      runFlirt(cached);
      sessionStorage.removeItem("deeptone_autorun");
    }
  }, []);

  async function runFlirt(message?: string) {
    sessionStorage.removeItem("deeptone_autorun");
    const source = (message ?? incoming).trim();
    if (!source) {
      setError(isEn ? "Paste a message to respond to" : "Plak een bericht om te reageren");
      return;
    }

    setError("");
    setLoading(true);
    setAdvice("");
    setAnswers([]);

    const nextConversation: Turn[] = [...conversation];
    const last = conversation[conversation.length - 1];

    if (!last || last.from !== "them" || last.text !== source) {
      nextConversation.push({ from: "them", text: source });
    }

    try {
      const res = await fetch("/api/flirt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: nextConversation.map((c) => `${c.from}: ${c.text}`).join("\n"), language: lang }),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Flirt mislukt");
        return;
      }

      setConversation(nextConversation);
      sessionStorage.setItem("deeptone_input", source);
      setIncoming("");
      setAdvice(typeof data.result.advice === "string" ? data.result.advice : "");
      setAnswers(data.result.answers || []);
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  }

  function useAnswer(text: string, index: number, answer: FlirtAnswer) {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setSelectedIndex(index);
    setConversation((prev) => [...prev, { from: "you", text }]);
    sessionStorage.setItem("deeptone_input", text);

    saveToDashboard({
      id: crypto.randomUUID(),
      tool: "flirt",
      label: answer.label,
      text,
      meta: answer.when_to_use,
      createdAt: new Date().toISOString(),
    });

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
            {isEn
              ? "Build tension over multiple turns — without being needy"
              : "Bouw spanning op in meerdere rondes — zonder needy te worden"}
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
              <label className="text-white font-semibold mb-2 block">{isEn ? "Their latest message" : "Laatste bericht van hen"}</label>
              <textarea
                className="w-full h-40 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-pink-500/40"
                value={incoming}
                onChange={(e) => setIncoming(e.target.value)}
                placeholder={isEn ? "Paste the message you just got" : "Plak het bericht dat je net kreeg"}
              />
            </div>

            {conversation.length > 0 && (
              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 space-y-3">
                <div className="flex items-center gap-2 text-slate-300 text-sm font-semibold">
                  <MessageSquare size={16} />
                  {isEn ? "Conversation so far" : "Gesprek tot nu toe"}
                </div>
                <div className="space-y-2 max-h-48 overflow-auto pr-1">
                  {conversation.map((c, idx) => (
                    <div
                      key={idx}
                      className={`flex ${c.from === "you" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`rounded-xl px-3 py-2 text-sm leading-relaxed ${
                          c.from === "you"
                            ? "bg-pink-600/30 border border-pink-500/40"
                            : "bg-slate-800/60 border border-slate-700"
                        }`}
                      >
                        <p className="text-[11px] uppercase tracking-wide text-slate-300 mb-1">
                          {c.from === "you" ? (isEn ? "You" : "Jij") : (isEn ? "Them" : "Hen")}
                        </p>
                        <p className="whitespace-pre-line text-white">{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-500/60 bg-red-500/15 p-4 text-red-100">
                {error}
              </div>
            )}

            <button
              onClick={() => runFlirt()}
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

            {advice && (
              <div className="rounded-2xl border border-pink-500/50 bg-pink-500/10 backdrop-blur p-6">
                <h3 className="text-pink-200 font-bold text-sm uppercase tracking-wider mb-2">
                  {isEn ? "Advice" : "Advies"}
                </h3>
                <p className="text-white leading-relaxed whitespace-pre-line">{advice}</p>
              </div>
            )}

            {answers.map((a, i) => (
              <div
                key={i}
                className={`rounded-2xl border bg-slate-900/60 backdrop-blur p-8 transition ${
                  selectedIndex === i
                    ? "border-pink-400/80 shadow-lg shadow-pink-500/20"
                    : "border-slate-800/80"
                }`}
              >
                {selectedIndex === i && (
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-pink-100 bg-pink-500/30 border border-pink-400/60 px-3 py-1 rounded-full mb-4">
                    <Check size={14} /> {isEn ? "Chosen" : "Gekozen"}
                  </span>
                )}
                <h3 className="text-pink-200 font-bold text-sm uppercase tracking-wider mb-3">
                  {a.label}
                </h3>

                <p className="whitespace-pre-line text-lg leading-relaxed text-white mb-6">
                  {a.text}
                </p>

                <p className="text-sm text-slate-400 mb-4">{a.when_to_use}</p>

                <button
                  onClick={() => useAnswer(a.text, i, a)}
                  className="w-full bg-slate-800 hover:bg-slate-700 py-3 rounded-xl flex justify-center gap-2 transition"
                >
                  {copied === i ? <Check /> : <Copy />}
                  {copied === i
                    ? isEn ? "Copied & selected" : "Gekopieerd & gekozen"
                    : isEn ? "Use this reply" : "Gebruik dit antwoord"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
