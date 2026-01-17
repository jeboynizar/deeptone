"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import ResultBlock from "@/components/ResultBlock";
import InfoHelp from "@/components/InfoHelp";
import { NextResponse } from "next/server";
export const runtime = "nodejs";


export async function POST() {
  return NextResponse.json({
    ok: true,
    result: {
      core_issue: "Test OK",
      signal: "API werkt",
      best_next_tool: "rewrite",
      why_this_tool: "Omdat dit een test is"
    }
  });
}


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
    <PageShell
      title="Analyzer"
      subtitle="Ontleed wat er écht wordt bedoeld"
    >
      <div className="flex gap-6">
        {/* LEFT */}
        <div className="flex-1 space-y-4">
          <textarea
            className="w-full h-40 bg-slate-900 border border-slate-800 rounded-xl p-4"
            placeholder="📩 Plak hier het gesprek"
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
              <ResultBlock title="🧠 Analyse" text={result.analysis} />
              <ResultBlock title="🎯 Intentie" text={result.intent} />
              <ResultBlock title="⚠️ Manipulatie" text={result.manipulation} />
              <ResultBlock title="💡 Advies" text={result.advice} />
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
