"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { HelpCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { useLanguage } from "@/components/LanguageProvider";
import PageShell from "@/components/pageshell";
import InfoHelp from "@/components/InfoHelp";
import ToolCard from "@/components/ToolCard";
import ToolGrid from "@/components/ToolGrid";
import InfoHelpFloating from "@/components/InfoHelpFloating";

function prettyTool(t: string) {
  const map: Record<string, string> = {
    flirt: "Flirt",
    toxicity: "Toxicity",
    strategie: "Strategie",
    timeline: "Timeline",
    rewrite: "Rewrite",
    tone: "Tone",
  };
  return map[t] || t;
}

// ✅ extra: wat doet elke tool (kort + duidelijk)
function toolReason(t: string) {
  const map: Record<string, string> = {
    flirt: "Gebruik dit als je spanning of aantrekkingskracht wil verhogen.",
    rewrite: "Gebruik dit als je iets wil zeggen zonder drama of uitleg.",
    toxicity: "Gebruik dit als je twijfelt of er manipulatie/druk speelt.",
    strategie: "Gebruik dit als je wil weten wat slim is qua timing en positie.",
    timeline: "Gebruik dit als je wil zien waar dit contact naartoe beweegt.",
    tone: "Gebruik dit als de inhoud klopt, maar je toon anders moet.",
  };
  return map[t] || "";
}

export default function AnalyzeClient() {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const { lang, isEn } = useLanguage();

  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const nextTool = useMemo(() => result?.best_next_tool || "", [result]);
  const canRun = text.trim().length >= 5;
  const autorunCapable = ["flirt", "toxicity"];

  // Prefill when coming from other tools
  useEffect(() => {
    const cached = sessionStorage.getItem("deeptone_input");
    if (cached) {
      setText(cached);
    }
  }, []);

  async function run() {
    setError(null);
    setResult(null);

    if (!text.trim()) {
      setError(isEn ? "Paste a conversation to analyze." : "Plak een gesprek om te analyseren.");
      setShake(true);
      textareaRef.current?.focus();
      setTimeout(() => setShake(false), 300);
      return;
    }

    if (!canRun) {
      setError(isEn ? "Add a bit more text (min 5 chars)." : "Plak iets meer tekst (minimaal 5 tekens).");
      setShake(true);
      textareaRef.current?.focus();
      setTimeout(() => setShake(false), 300);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, language: lang }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Analyse mislukt");

      setResult(data.result);
      if (!isSignedIn) {
        setShowLoginPrompt(true);
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function goToTool(tool: string, allowAuto = true) {
    if (!tool) return;
    sessionStorage.setItem("deeptone_input", text);
    if (allowAuto && autorunCapable.includes(tool.toLowerCase())) {
      sessionStorage.setItem("deeptone_autorun", tool.toLowerCase());
    } else {
      sessionStorage.removeItem("deeptone_autorun");
    }
    router.push(`/${tool.toLowerCase()}`);
  }

  function goToNextTool() {
    if (!nextTool) return;
    goToTool(nextTool, true);
  }

  // ✅ nieuw: toon aanpassen
  function goToTone() {
    goToTool("tone", false);
  }

  return (
    <PageShell
      title="Analyzer"
      subtitle={isEn ? "Unpack what’s really being said" : "Ontleed wat er écht wordt bedoeld"}
    >
      <ToolGrid
        left={
          <div className="space-y-5">
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/30 via-slate-700/20 to-emerald-500/20">
              <div className="rounded-2xl bg-slate-950/70 border border-slate-800/70 p-4 md:p-6">
                <div className="mb-4">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">
                      {isEn ? "Paste the conversation" : "Plak je gesprek"}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowHelp((v) => !v)}
                      className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 hover:border-slate-600 transition"
                      aria-label="Uitleg"
                    >
                      <HelpCircle size={18} />
                    </button>
                  </div>
                  <p className="text-slate-400 text-sm md:text-base mt-1">
                    {isEn
                      ? "Get one clear next step and why."
                      : "Krijg 1 duidelijke volgende stap + waarom."}
                  </p>
                </div>

                {showHelp && (
                  <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-200 space-y-2">
                    <p className="font-semibold text-white">
                      {isEn ? "How to use Analyzer" : "Hoe gebruik je Analyzer?"}
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-300">
                      <li>
                        {isEn
                          ? "Paste the full conversation (both sides)."
                          : "Plak het volledige gesprek (jij + ander)."}
                      </li>
                      <li>
                        {isEn
                          ? "You get one core, signal, and best next tool."
                          : "Je krijgt 1 kern, signaal en beste volgende tool."}
                      </li>
                      <li>
                        {isEn
                          ? "Use the buttons to jump to the next tool with the same input."
                          : "Gebruik de knoppen om direct door te klikken met dezelfde input."}
                      </li>
                    </ul>
                  </div>
                )}

                <textarea
                  ref={textareaRef}
                  className={[
                    "w-full min-h-[180px] lg:min-h-[240px] resize-none",
                    "bg-slate-900/60 border border-slate-800 rounded-2xl",
                    "p-4 md:p-5 text-base leading-relaxed",
                    "focus:outline-none focus:ring-2 focus:ring-blue-500/40",
                    shake ? "animate-[shake_0.3s_ease-in-out_1]" : "",
                  ].join(" ")}
                  placeholder={isEn ? "📩 Paste the conversation here..." : "📩 Plak hier het gesprek..."}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />

                <p className="mt-2 text-xs text-slate-400">
                  {isEn
                    ? "Any language is fine; answers come back in the language you paste."
                    : "Elke taal kan; antwoorden komen terug in de taal die je plakt."}
                </p>

                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={run}
                    disabled={loading}
                    className="flex-1 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50 transition"
                  >
                    {loading ? (isEn ? "Analyzing…" : "Analyseren…") : isEn ? "Analyze" : "Analyseer"}
                  </button>

                  <button
                    onClick={() => {
                      sessionStorage.setItem("deeptone_input", text);
                      router.push("/rewrite");
                    }}
                    className="sm:w-[220px] py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                  >
                    {isEn ? "Go to Rewrite" : "Direct naar Rewrite"}
                  </button>
                </div>

                {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
              </div>
            </div>

            {result && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  <h3 className="text-sm font-semibold text-slate-400 mb-2">
                    {isEn ? "🧠 Core" : "🧠 Kern"}
                  </h3>
                  <p className="text-base text-white leading-relaxed">
                    {result.core_issue}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  <h3 className="text-sm font-semibold text-slate-400 mb-2">
                    {isEn ? "📡 Signal" : "📡 Signaal"}
                  </h3>
                  <p className="text-base text-white leading-relaxed">
                    {result.signal}
                  </p>
                </div>

                <div className="md:col-span-2 rounded-2xl border-2 border-blue-500/40 bg-blue-600/10 p-5">
                  <h3 className="text-sm font-semibold text-blue-300 mb-3">
                    {isEn ? "➡️ Next step" : "➡️ Volgende stap"}
                  </h3>

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-slate-200 text-sm mb-1">
                        {isEn ? "Best tool:" : "Beste tool:"}
                      </p>
                      <p className="text-lg font-bold text-white mb-2">
                        {prettyTool(nextTool)}
                      </p>

                      {/* ✅ nieuw: wat doet deze tool */}
                      <p className="text-slate-300 text-sm">
                        {toolReason(nextTool)}
                      </p>

                      {/* ✅ bestaand: waarom dit nu */}
                      <p className="text-slate-500 text-sm mt-2">
                        {result.why_this_tool}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                      <button
                        onClick={goToNextTool}
                        className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 font-semibold transition whitespace-nowrap"
                      >
                        {isEn ? "Go to" : "Ga naar"} {prettyTool(nextTool)}
                      </button>

                      <button
                        onClick={() => goToTool("rewrite", false)}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition whitespace-nowrap"
                      >
                        {isEn ? "Rewrite" : "Rewrite"}
                      </button>

                      {/* ✅ nieuw: tone knop */}
                      <button
                        onClick={goToTone}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition whitespace-nowrap"
                      >
                        🎭 {isEn ? "Tone" : "Tone"}
                      </button>
                    </div>
                  </div>

                  {/* ✅ nieuw: mini uitleg tone */}
                  <p className="text-slate-500 text-xs mt-3">
                    {isEn
                      ? "Tip: use Tone if the message is fine but you want a different vibe."
                      : "Tip: gebruik Tone als je boodschap klopt, maar je anders wil overkomen."}
                  </p>
                </div>
              </div>
            )}

            {showLoginPrompt && (
              <div className="rounded-2xl border border-blue-600/40 bg-blue-600/10 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-blue-200">
                      {isEn ? "Save & continue" : "Sla op en ga verder"}
                    </p>
                    <p className="text-slate-200 text-sm">
                      {isEn
                        ? "Sign in to save this analysis and keep your thread across tools."
                        : "Log in om deze analyse op te slaan en verder te gaan tussen tools."}
                    </p>
                  </div>
                  <button
                    onClick={() => router.push("/sign-in")}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-sm font-semibold shadow-lg shadow-blue-500/25"
                  >
                    {isEn ? "Sign in" : "Inloggen"}
                  </button>
                </div>
              </div>
            )}

            <style jsx global>{`
              @keyframes shake {
                0%,
                100% {
                  transform: translateX(0);
                }
                25% {
                  transform: translateX(-6px);
                }
                50% {
                  transform: translateX(6px);
                }
                75% {
                  transform: translateX(-4px);
                }
              }
            `}</style>
          </div>
        }
        right={
          <div className="space-y-4">
            <InfoHelp>
              <p className="font-semibold mb-2">
                {isEn ? "What does Analyzer do?" : "Wat doet Analyzer?"}
              </p>
              <p>
                {isEn
                  ? "You get one hard conclusion: what’s really going on and which tool to use."
                  : "Je krijgt 1 harde conclusie: wat er écht speelt, en welke tool je nu moet gebruiken."}
              </p>

              <div className="mt-4 text-slate-400 text-sm">
                {isEn
                  ? "Tip: always paste the full conversation (also your messages)."
                  : "Tip: plak altijd het volledige gesprek (ook jouw berichten)."}
              </div>
            </InfoHelp>

            <ToolCard title={isEn ? "⚡ Quick actions" : "⚡ Snelle acties"}>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => goToTool("flirt", true)}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                >
                  Flirt
                </button>
                <button
                  onClick={() => goToTool("toxicity", true)}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                >
                  Toxicity
                </button>
                <button
                  onClick={() => goToTool("strategie", false)}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                >
                  Strategie
                </button>
                <button
                  onClick={() => goToTool("timeline", false)}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                >
                  Timeline
                </button>

                {/* ✅ nieuw: Tone in snelle acties */}
                <button
                  onClick={() => goToTool("tone", false)}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition col-span-2"
                >
                  {isEn ? "🎭 Adjust tone" : "🎭 Tone aanpassen"}
                </button>
              </div>
            </ToolCard>

            <InfoHelpFloating>
              <InfoHelp>
                <p className="font-semibold mb-1">
                  {isEn ? "What does this tool do?" : "Wat doet deze tool?"}
                </p>
                <p className="text-sm text-slate-300 mb-3">
                  {isEn
                    ? "Analyzer reads between the lines and picks the right next step."
                    : "Analyzer leest tussen de regels door en kiest de juiste volgende stap."}
                </p>

                <p className="font-semibold mb-1">
                  {isEn ? "What do you paste here?" : "Wat plak je hier?"}
                </p>
                <p className="text-sm text-slate-300 mb-3">
                  {isEn
                    ? "The conversation or message you’re unsure about."
                    : "Het gesprek of bericht waar je over twijfelt."}
                </p>

                <p className="font-semibold mb-1">{isEn ? "Example" : "Voorbeeld"}</p>
                <p className="text-sm italic text-slate-400">
                  {isEn
                    ? '"He says everything is fine but keeps replying later."'
                    : '"Hij zegt dat alles goed is, maar reageert steeds later."'}
                </p>
              </InfoHelp>
            </InfoHelpFloating>
          </div>
        }
      />
    </PageShell>
  );
}
