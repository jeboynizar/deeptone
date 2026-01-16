"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import ResultBlock from "@/components/ResultBlock";
import InfoHelp from "@/components/InfoHelp"; // Ensure you import InfoHelp
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import { saveConversation } from "@/lib/conversations";
export const dynamic = "force-dynamic";



export default function StrategiePage() {
  const [situation, setSituation] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
const [showFeedback, setShowFeedback] = useState(false);
  async function run() {
    setError(null);
    setResult(null);

    if (!situation.trim()) {
      setError("Beschrijf de situatie.");
      return;
    }


    setLoading(true);

    try {
      const res = await fetch("/api/strategie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Er ging iets mis");
      }

     setResult(data.result);
     saveConversation("Strategie", situation, result);

if (registerRun()) {
  setShowFeedback(true);
}
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
    if (registerRun()) {
  setShowFeedback(true);
}

  }

  return (
    <PageShell
      title="Strategie"
      subtitle="Wat is slim — en wat verpest je positie?"
    >
      <div className="flex gap-4">
        <div className="flex-1 space-y-4">
          <textarea
            className="w-full h-32 bg-slate-900 border border-slate-800 rounded-xl p-4"
            placeholder="🧠 Beschrijf de situatie zo eerlijk mogelijk…"
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
          />

          <button
            onClick={run}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-semibold disabled:opacity-50"
          >
            {loading ? "Denkt…" : "Geef strategie"}
          </button>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          {result && (
            <div className="mt-6 space-y-4">
              <ResultBlock title="🔍 Wat er écht speelt" text={result.realDynamics} />

              <ResultBlock title="⚠️ Verborgen risico" text={result.hiddenRisk} />

              <ResultBlock title="🎯 Beste zet nu" text={result.bestMoveNow} />

              <ResultBlock title="❌ Niet doen" text={result.whatNotToDo} />

              <ResultBlock title="⏱ Timingregel" text={result.timingRule} />
            </div>
          )}
        </div>

        <div className="flex-none w-1/9">
          <InfoHelp>
            <p className="font-semibold mb-1">Wat doet Strategie?</p>
            <p>
              Deze tool geeft je de beste zet
              zonder emotie of moraal.
            </p>

            <p className="font-semibold mt-3 mb-1">Wat plak je?</p>
            <p>De situatie zoals die nu is.</p>

            <p className="font-semibold mt-3 mb-1">Voorbeeld</p>
            <p className="italic">
              “📥 Voorbeeld:
“Ik heb drie dagen niks gestuurd.
Nu stuurt zij ineens: ‘gaat alles goed?’
Ik weet niet of ik moet reageren of wachten.”
”
            </p>
          </InfoHelp>
        </div>
{showFeedback && (
  <FeedbackModal
    tool="strategie"
    onClose={() => setShowFeedback(false)}
  />
)}




      </div>
    </PageShell>
  );
}
