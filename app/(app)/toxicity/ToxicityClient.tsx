"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Copy, Check, HelpCircle, MessageSquare } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import Link from "next/link";

import { saveToDashboard } from "@/lib/dashboard";

type Turn = {
  from: "them" | "you";
  text: string;
};

type ToxicityResultWithAdvice = {
  advice?: string;
  toxic_signals: string;
  hidden_dynamic: string;
  risk_if_you_ignore: string;
  best_reply: string;
  why_this_works: string;
};

export default function ToxicityClient() {
  const [incoming, setIncoming] = useState("");
  const [result, setResult] = useState<ToxicityResultWithAdvice | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [conversation, setConversation] = useState<Turn[]>([]);
  const [selected, setSelected] = useState(false);
  const { lang, isEn } = useLanguage();
  const autoRunRef = useRef(false);


  useEffect(() => {
    const cached = sessionStorage.getItem("deeptone_input");
    if (cached) {
      setIncoming(cached);
      setConversation([{ from: "them", text: cached }]);
    }

    const autorun = sessionStorage.getItem("deeptone_autorun");
    if (autorun === "toxicity" && cached && !autoRunRef.current) {
      autoRunRef.current = true;
      runToxicity(cached);
      sessionStorage.removeItem("deeptone_autorun");
    }
  }, []);


  async function runToxicity(message?: string) {
    sessionStorage.removeItem("deeptone_autorun");
    const source = (message ?? incoming).trim();
    if (!source) {
      setError(isEn ? "Paste a message to analyze" : "Plak een bericht om te analyseren");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    const nextConversation: Turn[] = [...conversation];
    const last = conversation[conversation.length - 1];

    if (!last || last.from !== "them" || last.text !== source) {
      nextConversation.push({ from: "them", text: source });
    }

    try {
      const res = await fetch("/api/toxicity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: nextConversation.map((c) => `${c.from}: ${c.text}`).join("\n"), language: lang }),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Analyse mislukt");
        return;
      }

      setConversation(nextConversation);
      sessionStorage.setItem("deeptone_input", source);
      setIncoming("");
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
    setSelected(true);

    setConversation((prev) => [...prev, { from: "you", text: result.best_reply }]);
    sessionStorage.setItem("deeptone_input", result.best_reply);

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
            ← {isEn ? "Back" : "Terug"}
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
          <p className="text-slate-300 text-lg">
            {isEn
              ? "Spot what’s wrong, reply once, then keep going"
              : "Zie wat er misgaat, reageer en ga daarna verder"}
          </p>

          {showHelp && (
            <div className="mt-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-200 space-y-2">
              <p className="font-semibold text-white">{isEn ? "How to use Toxicity" : "Hoe gebruik je Toxicity?"}</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                <li>{isEn ? "Paste the message/convo that feels off." : "Plak het bericht/gesprek dat onveilig voelt."}</li>
                <li>{isEn ? "You get red flags, hidden dynamic, and risk." : "Je krijgt rode vlaggen, verborgen dynamiek en risico."}</li>
                <li>{isEn ? "Use the best reply or save it." : "Gebruik de beste reactie of sla hem op."}</li>
              </ul>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur p-6">
              <label className="text-white font-semibold mb-2 block">{isEn ? "Their latest message" : "Laatste bericht"}</label>
              <textarea
                className="w-full h-40 bg-black/30 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-red-500/40"
                value={incoming}
                onChange={(e) => setIncoming(e.target.value)}
                placeholder={isEn ? "Paste the latest message or conversation" : "Plak het laatste bericht of gesprek"}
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
                    <div key={idx} className={`flex ${c.from === "you" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`rounded-xl px-3 py-2 text-sm leading-relaxed ${
                          c.from === "you"
                            ? "bg-red-600/30 border border-red-500/40"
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
              onClick={() => runToxicity()}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-red-500 to-rose-500 py-4 font-bold flex justify-center gap-2 shadow-lg shadow-red-500/25 hover:brightness-110 transition disabled:opacity-60"
            >
              {loading ? (isEn ? "Analyzing…" : "Analyseert…") : <>{isEn ? "Analyze" : "Analyseer"} <ArrowRight /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div className="space-y-6">
            {!result && !loading && (
              <div className="h-full flex items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur p-6 text-slate-400 text-center">
                {isEn ? "Paste a message to get insight" : "Plak een bericht om inzicht te krijgen"}
              </div>
            )}

            {result && (
              <>
                {result.advice && (
                  <Block title={isEn ? "Advice" : "Advies"}>{result.advice}</Block>
                )}

                <Block title={isEn ? "🚩 What’s wrong here" : "🚩 Wat hier misgaat"}>{result.toxic_signals}</Block>

                <Block title={isEn ? "🕳 Hidden dynamic" : "🕳 Verborgen dynamiek"}>{result.hidden_dynamic}</Block>

                <Block title={isEn ? "⚠️ Risk if you ignore" : "⚠️ Risico als je dit negeert"}>{result.risk_if_you_ignore}</Block>

                <div className={`rounded-2xl p-8 border bg-red-500/15 ${selected ? "border-red-300/80 shadow-lg shadow-red-500/20" : "border-red-500/50"}`}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-red-200 font-bold text-sm uppercase">{isEn ? "Best reply" : "Beste reactie"}</h3>
                    {selected && (
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-red-50 bg-red-500/30 border border-red-300/60 px-3 py-1 rounded-full">
                        <Check size={14} /> {isEn ? "Chosen" : "Gekozen"}
                      </span>
                    )}
                  </div>
                  <p className="whitespace-pre-line text-lg text-white leading-relaxed mb-6">
                    {result.best_reply}
                  </p>

                  <button
                    onClick={copyAndSave}
                    className="w-full bg-slate-800 hover:bg-slate-700 py-3 rounded-xl flex justify-center gap-2 transition"
                  >
                    {copied ? <Check /> : <Copy />}
                    {copied
                      ? isEn ? "Copied & selected" : "Gekopieerd & gekozen"
                      : isEn ? "Use this reply" : "Gebruik deze reactie"}
                  </button>
                </div>

                <Block title={isEn ? "Why this works" : "Waarom dit werkt"}>{result.why_this_works}</Block>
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
