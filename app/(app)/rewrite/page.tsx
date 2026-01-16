"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import ResultBlock from "@/components/ResultBlock";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import { saveConversation } from "@/lib/conversations";

export const dynamic = "force-dynamic";


export default function RewritePage() {
  const [text, setText] = useState("");
  const [intent, setIntent] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showFeedback, setShowFeedback] = useState(false);
  


  async function run() {
    setError(null);
    setResult(null);

    if (!text.trim() || !intent.trim()) {
      setError("Vul het bericht en je intentie in.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, intent }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Er ging iets mis");
      }
      

     setResult(data.result);

if (registerRun()) {
  setShowFeedback(true);
}
    } catch (e: any)
    {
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
      title={
        <div className="flex items-center gap-2">
          Rewrite
        </div>
      }
      subtitle="Zeg wat je wilt — duidelijk en normaal."
    >
      <div className="flex space-x-4">
        <div className="flex-1 space-y-4">
          <textarea
            className="w-full h-28 bg-slate-900 border border-slate-800 rounded-xl p-4"
            placeholder="📩 Bericht dat je kreeg"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <textarea
            className="w-full h-24 bg-slate-900 border border-slate-800 rounded-xl p-4"
            placeholder="🎯 Wat wil jij duidelijk maken?"
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
          />

          <button
            onClick={run}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold disabled:opacity-50"
          >
            {loading ? "Denkt…" : "Maak antwoorden"}
          </button>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          {result && (
            <div className="mt-6 space-y-4">
              <ResultBlock title="💬 Direct" text={result.direct} />
              <ResultBlock title="😌 Rustig" text={result.calm} />
              <ResultBlock title="😏 Zelfverzekerd" text={result.confident} />
              <ResultBlock title="🧠 Waarom dit werkt" text={result.why} />
            </div>
          )}

        {showFeedback && (
  <FeedbackModal
    tool="rewrite"
    onClose={() => setShowFeedback(false)}
  />
)}


        </div>

        <div className="flex-none w-1/9">
          <InfoHelp>
            <p className="font-semibold mb-1">Wat doet Rewrite?</p>
            <p>
              Rewrite helpt je een antwoord sturen zonder ruzie,
              uitleg of ongemak.
            </p>

            <p className="font-semibold mt-3 mb-1">Wat plak je?</p>
            <p>
              • Het bericht dat je kreeg<br />
              • Wat jij duidelijk wil maken<br />
              • Hoe je wil overkomen (optioneel)
            </p>

            <p className="font-semibold mt-3 mb-1">Voorbeeld</p>
            <p className="italic">
              Bericht: “Waar was je?”<br />
              Intentie: “Ik wil geen discussie”
            </p>
          </InfoHelp>
          
        </div>
      </div>
    </PageShell>
  );
}
