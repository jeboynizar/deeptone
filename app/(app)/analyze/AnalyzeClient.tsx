"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import ResultBlock from "@/components/ResultBlock";
import InfoHelp from "@/components/InfoHelp";

export default function AnalyzeClient() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setError(null);
    setResult(null);

    if (!text.trim()) {
      setError("Plak een gesprek om te analyseren.");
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
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Analyse mislukt");
      }

      setResult(data.result);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell title="Analyzer" subtitle="Ontleed wat er écht wordt bedoeld">
      <div className="flex gap-6">
        {/* LEFT */}
      <div className="w-full max-w-4xl mx-auto space-y-6">

         <textarea
  className="
    w-full
    min-h-[220px]
    bg-slate-900
    border border-slate-800
    rounded-2xl
    p-6
    text-base
    leading-relaxed
    focus:outline-none
    focus:ring-2
    focus:ring-blue-600
  "
  placeholder="📩 Plak hier het gesprek dat je wilt analyseren"
  value={text}
  onChange={(e) => setText(e.target.value)}
/>


          <button
            onClick={run}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50"
          >
            {loading ? "Analyseren…" : "Analyseer gesprek"}
          </button>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          {result && (
            <div className="mt-6 space-y-4">
              <ResultBlock title="🧠 Kernprobleem" text={result.core_issue} />
              <ResultBlock title="📡 Signaal" text={result.signal} />
              <ResultBlock title="➡️ Volgende stap" text={result.why_this_tool} />
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="w-72 hidden md:block">
          <InfoHelp>
            <p className="font-semibold mb-2">Wat doet Analyzer?</p>
            <p>
              Analyzer leest tussen de regels door:
              intentie, machtsdynamiek en verborgen druk.
            </p>
          </InfoHelp>
        </div>
      </div>
    </PageShell>
  );
}
