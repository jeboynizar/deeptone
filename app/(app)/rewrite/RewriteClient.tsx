"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import ResultBlock from "@/components/ResultBlock";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";

export default function RewritePage() {
  const [text, setText] = useState("");
  const [intent, setIntent] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const canRun = text.trim().length > 3 && intent.trim().length > 3;

  async function run() {
    if (!canRun) {
      setError("Vul zowel het bericht als je intentie in.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, intent }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Rewrite mislukt");
      }

      setResult(data.result);

      if (registerRun()) {
        setShowFeedback(true);
      }
    } catch (e: any) {
      setError(e.message || "Er ging iets mis.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell
      title="Rewrite"
      subtitle="Zeg wat je wilt — zonder spanning, zonder drama."
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT */}
        <div className="flex-1 space-y-4">
          {/* INPUT CARD */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-4">
            <textarea
              className="w-full min-h-[140px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm"
              placeholder="📩 Wat kreeg je?"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <textarea
              className="w-full min-h-[110px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm"
              placeholder="🎯 Wat wil jij duidelijk maken?"
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
            />

            <button
              onClick={run}
              disabled={loading || !canRun}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold disabled:opacity-40"
            >
              {loading ? "Denkt…" : "Maak antwoord"}
            </button>

            {error && (
              <p className="text-sm text-red-400">{error}</p>
            )}
          </div>

          {/* RESULT */}
          {result && (
            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <ResultBlock title="💬 Direct" text={result.direct} />
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <ResultBlock title="😌 Rustig" text={result.calm} />
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <ResultBlock title="😏 Zelfverzekerd" text={result.confident} />
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <ResultBlock title="🧠 Waarom dit werkt" text={result.why} />
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — DESKTOP ONLY */}
        <div className="hidden lg:block w-72 shrink-0">
          <InfoHelp>
            <p className="font-semibold mb-2">Wat doet Rewrite?</p>
            <p>
              Rewrite helpt je reageren zonder:
              <br />• ruzie
              <br />• uitleg
              <br />• ongemak
            </p>

            <p className="font-semibold mt-4 mb-1">Gebruik dit als:</p>
            <p className="text-sm">
              Je iets wil zeggen<br />
              maar niet wil escaleren.
            </p>

            <p className="font-semibold mt-4 mb-1">Voorbeeld</p>
            <p className="italic text-sm">
              Bericht: “Waar was je?”<br />
              Intentie: “Geen discussie”
            </p>
          </InfoHelp>
        </div>
      </div>

      {/* FEEDBACK */}
      {showFeedback && (
        <FeedbackModal
          tool="rewrite"
          onClose={() => setShowFeedback(false)}
        />
      )}
    </PageShell>
  );
}
