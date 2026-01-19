"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageShell from "@/components/pageshell";
import ResultBlock from "@/components/ResultBlock";
import InfoHelp from "@/components/InfoHelp";

export default function AnalyzeClient() {
  const router = useRouter();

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
      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT */}
        <div className="flex-1 space-y-4">
          <textarea
            className="w-full min-h-[220px] lg:min-h-[180px] bg-slate-900 border border-slate-800 rounded-xl p-4 text-base lg:text-sm"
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
              <ResultBlock title="🧠 Kern" text={result.core_issue} />
              <ResultBlock title="📡 Signaal" text={result.signal} />

              <ResultBlock
                title="➡️ Volgende stap"
                text={`Gebruik de tool: ${result.best_next_tool}`}
              />

              <button
                onClick={() => router.push(`/${result.best_next_tool}`)}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-semibold"
              >
                Ga naar {result.best_next_tool}
              </button>

              <ResultBlock title="❓ Waarom" text={result.why_this_tool} />
            </div>
          )}
        </div>

        {/* RIGHT / BOTTOM */}
        <div className="w-full lg:w-72">
          <InfoHelp>
            <p className="font-semibold mb-2">Wat doet Analyzer?</p>
            <p>
              Analyzer leest tussen de regels door en stuurt je direct
              naar de juiste tool.
            </p>
          </InfoHelp>
        </div>
      </div>
    </PageShell>
  );
}
