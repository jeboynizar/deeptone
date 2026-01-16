"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import ResultBlock from "@/components/ResultBlock";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import { saveConversation } from "@/lib/conversations";
export const dynamic = "force-dynamic"; 

export default function ToxicityPage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  async function run() {
    setError(null);
    setResult(null);

    if (!text.trim()) {
      setError("Plak een bericht om te analyseren.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/toxicity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Er ging iets mis");
      }

      setResult(data.result);
      saveConversation("Toxicity", text, data.result);

      if (registerRun()) {
        setShowFeedback(true);
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell
      title="Toxicity"
      subtitle="Zie rode vlaggen die je makkelijk mist."
    >
      <div className="flex gap-4">
        <div className="flex-1 space-y-4">
          <textarea
            className="w-full h-32 bg-slate-900 border border-slate-800 rounded-xl p-4"
            placeholder="📩 Bericht dat je kreeg"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button
            onClick={run}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 font-semibold disabled:opacity-50"
          >
            {loading ? "Analyseert…" : "Analyseer toxicity"}
          </button>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          {result && (
            <div className="mt-6 space-y-4">
              <ResultBlock title="Toxic signals" text={result.toxic_signals} />
              <ResultBlock title="Verborgen dynamiek" text={result.hidden_dynamic} />
              <ResultBlock title="Risico als je dit negeert" text={result.risk_if_you_ignore} />
              <ResultBlock title="Hoe hiermee omgaan" text={result.how_to_handle_it} />
            </div>
          )}
        </div>

        <div className="flex-none w-1/9">
          <InfoHelp>
            <p className="font-semibold mb-1">Wat doet Toxicity?</p>
            <p>
              Deze tool laat zien of een bericht manipulatief, controlerend
              of grensoverschrijdend is — ook als het subtiel gebeurt.
            </p>

            <p className="font-semibold mt-3 mb-1">Wat plak je?</p>
            <p>Het bericht of een stukje chat waar je aan twijfelt.</p>

            <p className="font-semibold mt-3 mb-1">Voorbeeld 1</p>
            <p className="italic">
              “Jij bent altijd zo gevoelig. Iedereen doet dit gewoon.”
            </p>
          </InfoHelp>
        </div>

        {showFeedback && (
          <FeedbackModal
            tool="toxicity"
            onClose={() => setShowFeedback(false)}
          />
        )}
      </div>
    </PageShell>
  );
}
