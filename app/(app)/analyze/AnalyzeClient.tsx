"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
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
  };
  return map[t] || t;
}

export default function AnalyzeClient() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const nextTool = useMemo(() => result?.best_next_tool || "", [result]);
  const canRun = text.trim().length >= 5;

  // Redirect naar login als niet ingelogd
  if (isLoaded && !isSignedIn) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-6">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold">
            Je moet inloggen
          </h1>
          <p className="text-slate-400 text-lg">
            DeepTone is alleen voor ingelogde gebruikers.
          </p>
          <button
            onClick={() => router.push("/sign-in")}
            className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold transition"
          >
            Ga naar inloggen
          </button>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-slate-400">Laden...</p>
      </div>
    );
  }

  async function run() {
    setError(null);
    setResult(null);

    if (!text.trim()) {
      setError("Plak een gesprek om te analyseren.");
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
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Analyse mislukt");

      setResult(data.result);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function goToNextTool() {
    sessionStorage.setItem("deeptone_input", text);
    router.push(`/${nextTool.toLowerCase()}`);
  }

  return (
    <PageShell title="Analyzer" subtitle="Ontleed wat er écht wordt bedoeld">
      <ToolGrid
        left={
          <div className="space-y-5">
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/30 via-slate-700/20 to-emerald-500/20">
              <div className="rounded-2xl bg-slate-950/70 border border-slate-800/70 p-4 md:p-6">
                <div className="mb-4">
                  <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">
                    Plak je gesprek
                  </h2>
                  <p className="text-slate-400 text-sm md:text-base mt-1">
                    Krijg 1 duidelijke volgende stap + waarom.
                  </p>
                </div>

                <textarea
                  ref={textareaRef}
                  className={[
                    "w-full min-h-[180px] lg:min-h-[240px] resize-none",
                    "bg-slate-900/60 border border-slate-800 rounded-2xl",
                    "p-4 md:p-5 text-base leading-relaxed",
                    "focus:outline-none focus:ring-2 focus:ring-blue-500/40",
                    shake ? "animate-[shake_0.3s_ease-in-out_1]" : "",
                  ].join(" ")}
                  placeholder="📩 Plak hier het gesprek..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />

                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={run}
                    disabled={loading}
                    className="flex-1 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50 transition"
                  >
                    {loading ? "Analyseren…" : "Analyseer"}
                  </button>

                  <button
                    onClick={() => router.push("/rewrite")}
                    className="sm:w-[220px] py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                  >
                    Direct naar Rewrite
                  </button>
                </div>

                {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
              </div>
            </div>

            {result && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  <h3 className="text-sm font-semibold text-slate-400 mb-2">
                    🧠 Kern
                  </h3>
                  <p className="text-base text-white leading-relaxed">
                    {result.core_issue}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  <h3 className="text-sm font-semibold text-slate-400 mb-2">
                    📡 Signaal
                  </h3>
                  <p className="text-base text-white leading-relaxed">
                    {result.signal}
                  </p>
                </div>

                <div className="md:col-span-2 rounded-2xl border-2 border-blue-500/40 bg-blue-600/10 p-5">
                  <h3 className="text-sm font-semibold text-blue-300 mb-3">
                    ➡️ Volgende stap
                  </h3>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-slate-200 text-sm mb-1">
                        Beste tool:
                      </p>
                      <p className="text-lg font-bold text-white mb-2">
                        {prettyTool(nextTool)}
                      </p>
                      <p className="text-slate-400 text-sm">
                        {result.why_this_tool}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                      <button
                        onClick={goToNextTool}
                        className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 font-semibold transition whitespace-nowrap"
                      >
                        Ga naar {prettyTool(nextTool)}
                      </button>
                      <button
                        onClick={() => {
                          sessionStorage.setItem("deeptone_input", text);
                          router.push("/rewrite");
                        }}
                        className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition whitespace-nowrap"
                      >
                        Rewrite
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <style jsx global>{`
              @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-6px); }
                50% { transform: translateX(6px); }
                75% { transform: translateX(-4px); }
              }
            `}</style>
          </div>
        }
        right={
          <div className="space-y-4">
            <InfoHelp>
              <p className="font-semibold mb-2">Wat doet Analyzer?</p>
              <p>
                Je krijgt 1 harde conclusie: wat er écht speelt, en welke tool je
                nu moet gebruiken.
              </p>

              <div className="mt-4 text-slate-400 text-sm">
                Tip: plak altijd het volledige gesprek (ook jouw berichten).
              </div>
            </InfoHelp>

            <ToolCard title="⚡ Snelle acties">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    sessionStorage.setItem("deeptone_input", text);
                    router.push("/flirt");
                  }}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                >
                  Flirt
                </button>
                <button
                  onClick={() => {
                    sessionStorage.setItem("deeptone_input", text);
                    router.push("/toxicity");
                  }}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                >
                  Toxicity
                </button>
                <button
                  onClick={() => {
                    sessionStorage.setItem("deeptone_input", text);
                    router.push("/strategie");
                  }}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                >
                  Strategie
                </button>
                <button
                  onClick={() => {
                    sessionStorage.setItem("deeptone_input", text);
                    router.push("/timeline");
                  }}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold transition"
                >
                  Timeline
                </button>
              </div>
            </ToolCard>

            <InfoHelpFloating>
              <InfoHelp>
                <p className="font-semibold mb-1">Wat doet deze tool?</p>
                <p className="text-sm text-slate-300 mb-3">
                  Analyzer leest tussen de regels door en kiest de juiste volgende stap.
                </p>

                <p className="font-semibold mb-1">Wat plak je hier?</p>
                <p className="text-sm text-slate-300 mb-3">
                  Het gesprek of bericht waar je over twijfelt.
                </p>

                <p className="font-semibold mb-1">Voorbeeld</p>
                <p className="text-sm italic text-slate-400">
                  "Hij zegt dat alles goed is, maar reageert steeds later."
                </p>
              </InfoHelp>
            </InfoHelpFloating>
          </div>
        }
      />
    </PageShell>
  );
}
