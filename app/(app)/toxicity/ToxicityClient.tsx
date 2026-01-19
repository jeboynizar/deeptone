"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import { saveConversation } from "@/lib/conversations";
import InfoHelpFloating from "@/components/InfoHelpFloating";


export default function ToxicityPage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const canRun = text.trim().length >= 5;

  async function run() {
    if (!canRun) {
      setError("Plak iets meer context voor een goede analyse.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/toxicity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Toxicity analyse mislukt");
      }

      setResult(data.result);
      saveConversation("Toxicity", text, data.result);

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
      title="Toxicity"
      subtitle="Zie rode vlaggen die je anders mist."
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT */}
        <div className="flex-1 space-y-4">
          {/* INPUT */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-4">
            <textarea
              className="w-full min-h-[180px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm focus:outline-none focus:ring-2 focus:ring-red-500/40"
              placeholder="📩 Plak het bericht of gesprek waar je aan twijfelt…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <button
              onClick={run}
              disabled={loading || !canRun}
              className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 font-semibold disabled:opacity-40 transition"
            >
              {loading ? "Analyseert…" : "Analyseer toxicity"}
            </button>

            {error && <p className="text-sm text-red-400">{error}</p>}
            {!canRun && text.length > 0 && (
              <p className="text-xs text-slate-500">
                Plak meer tekst voor betere analyse
              </p>
            )}
          </div>

          {/* RESULT */}
          {result && <ToxicityResultView result={result} />}
        </div>

        {/* RIGHT — DESKTOP ONLY */}
        <div className="hidden lg:block w-72 shrink-0">
          <InfoHelp>
            <p className="font-semibold mb-2">Wat doet Toxicity?</p>
            <p>
              Herkent manipulatie, controle
              en grensoverschrijdingen —
              ook subtiel.
            </p>

            <p className="font-semibold mt-4 mb-1">Let op:</p>
            <p className="text-sm">
              Schuld omdraaien, gaslighting,
              passief-agressief, druk zetten.
            </p>

            <p className="font-semibold mt-4 mb-1">Voorbeeld</p>
            <p className="italic text-sm">
              "Je bent altijd zo gevoelig.
              Iedereen doet dit."
            </p>
          </InfoHelp>
        </div>
      </div>

      <InfoHelpFloating>
        <InfoHelp>
          <p className="font-semibold mb-1">Wat doet deze tool?</p>
          <p className="text-sm text-slate-300 mb-3">
            Toxicity herkent manipulatie en verborgen druk.
          </p>

          <p className="font-semibold mb-1">Wat plak je hier?</p>
          <p className="text-sm text-slate-300 mb-3">
            Een bericht waar je een slecht gevoel bij hebt.
          </p>

          <p className="font-semibold mb-1">Voorbeeld</p>
          <p className="text-sm italic text-slate-400">
            "Je bent echt te gevoelig, iedereen doet dit."
          </p>
        </InfoHelp>
      </InfoHelpFloating>

      {showFeedback && (
        <FeedbackModal
          tool="toxicity"
          onClose={() => setShowFeedback(false)}
        />
      )}
    </PageShell>
  );
}

/* ================= RESULT VIEW ================= */

function Block({
  title,
  children,
}: {
  title: string;
  children: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
      <h3 className="text-sm font-semibold text-slate-400 mb-2">
        {title}
      </h3>
      <p className="text-base text-white leading-relaxed">
        {children}
      </p>
    </div>
  );
}

function ToxicityResultView({ result }: { result: any }) {
  return (
    <div className="mt-6 grid gap-4">
      <Block title="🚩 Toxic signals">
        {result.toxic_signals}
      </Block>

      <Block title="🕳 Verborgen dynamiek">
        {result.hidden_dynamic}
      </Block>

      <Block title="⚠️ Risico als je dit negeert">
        {result.risk_if_you_ignore}
      </Block>

      <div className="rounded-2xl border-2 border-red-500/40 bg-red-600/10 p-5">
        <h3 className="text-sm font-semibold text-red-300 mb-2">
          Hoe hiermee omgaan
        </h3>
        <p className="text-base font-semibold text-white leading-relaxed">
          {result.how_to_handle_it}
        </p>
      </div>
    </div>
  );
}
