"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import PageShell from "@/components/pageshell";
import InfoHelp from "@/components/InfoHelp";
import ToolCard from "@/components/ToolCard";
import ToolGrid from "@/components/ToolGrid";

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
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const nextTool = useMemo(() => result?.best_next_tool || "", [result]);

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

  return (
    <PageShell title="Analyzer" subtitle="Ontleed wat er écht wordt bedoeld">
      <ToolGrid
        left={
          <div className="space-y-5">
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/30 via-slate-700/20 to-emerald-500/20">
              <div className="rounded-2xl bg-slate-950/70 border border-slate-800/70 p-4 md:p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">
                      Plak je gesprek
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base mt-1">
                      Krijg 1 duidelijke volgende stap + waarom.
                    </p>
                  </div>
                </div>

                <textarea
                  ref={textareaRef}
                  className={[
                    "w-full min-h-[240px] lg:min-h-[260px] resize-none",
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
                    className="flex-1 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50"
                  >
                    {loading ? "Analyseren…" : "Analyseer"}
                  </button>

                  <button
                    onClick={() => router.push("/rewrite")}
                    className="sm:w-[220px] py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold"
                  >
                    Direct naar Rewrite
                  </button>
                </div>

                {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
              </div>
            </div>

            {result && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ToolCard title="🧠 Kern">
                  <p className="text-slate-200">{result.core_issue}</p>
                </ToolCard>

                <ToolCard title="📡 Signaal">
                  <p className="text-slate-200">{result.signal}</p>
                </ToolCard>

                <div className="md:col-span-2">
                  <ToolCard title="➡️ Volgende stap">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                      <div className="text-slate-200">
                        Beste tool:{" "}
                        <span className="font-bold text-slate-100">
                          {prettyTool(nextTool)}
                        </span>
                        <div className="text-slate-400 mt-1 text-sm">
                          {result.why_this_tool}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => router.push(`/${nextTool}`)}
                          className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 font-semibold"
                        >
                          Ga naar {prettyTool(nextTool)}
                        </button>
                        <button
                          onClick={() => router.push("/rewrite")}
                          className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold"
                        >
                          Rewrite
                        </button>
                      </div>
                    </div>
                  </ToolCard>
                </div>
              </div>
            )}

            {/* shake keyframes */}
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
                  onClick={() => router.push("/flirt")}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold"
                >
                  Flirt
                </button>
                <button
                  onClick={() => router.push("/toxicity")}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold"
                >
                  Toxicity
                </button>
                <button
                  onClick={() => router.push("/strategie")}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold"
                >
                  Strategie
                </button>
                <button
                  onClick={() => router.push("/timeline")}
                  className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 font-semibold"
                >
                  Timeline
                </button>
              </div>
            </ToolCard>
          </div>
        }
      />
    </PageShell>
  );
}
