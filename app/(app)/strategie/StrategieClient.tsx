"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import { saveConversation } from "@/lib/conversations";
import InfoHelpFloating from "@/components/InfoHelpFloating";


export default function StrategiePage() {
  const [situation, setSituation] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const canRun = situation.trim().length > 5;

  async function run() {
    if (!canRun) {
      setError("Beschrijf de situatie iets uitgebreider.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/strategie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Strategie mislukt");
      }

      setResult(data.result);
      saveConversation("Strategie", situation, data.result);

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
      title="Strategie"
      subtitle="Wat is slim — en wat kost je positie?"
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT */}
        <div className="flex-1 space-y-4">
          {/* INPUT CARD */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-4">
            <textarea
              className="w-full min-h-[180px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              placeholder="🧠 Beschrijf de situatie zo eerlijk mogelijk…"
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
            />

            <button
              onClick={run}
              disabled={loading || !canRun}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-semibold disabled:opacity-40 transition"
            >
              {loading ? "Denkt…" : "Geef strategie"}
            </button>

            {error && <p className="text-sm text-red-400">{error}</p>}
            {!canRun && situation.length > 0 && (
              <p className="text-xs text-slate-500">
                Beschrijf meer voor betere strategie
              </p>
            )}
          </div>

          {/* RESULT */}
          {result && (
            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  🔍 Wat er écht speelt
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {result.realDynamics}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  ⚠️ Verborgen risico
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {result.hiddenRisk}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-600/10 p-5">
                <h3 className="text-sm font-semibold text-emerald-300 mb-2">
                  🎯 Beste zet nu
                </h3>
                <p className="text-base font-semibold text-white leading-relaxed">
                  {result.bestMoveNow}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  ❌ Niet doen
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {result.whatNotToDo}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  ⏱ Timingregel
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {result.timingRule}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — DESKTOP ONLY */}
        <div className="hidden lg:block w-72 shrink-0">
          <InfoHelp>
            <p className="font-semibold mb-2">Wat doet Strategie?</p>
            <p>
              Kijkt naar macht, timing en positie.
              Voorbij gevoel.
            </p>

            <p className="font-semibold mt-4 mb-1">Gebruik dit als:</p>
            <p className="text-sm">
              Je twijfelt of actie je
              sterker of zwakker maakt.
            </p>

            <p className="font-semibold mt-4 mb-1">Voorbeeld</p>
            <p className="italic text-sm">
              "Ik heb 3 dagen niks gestuurd.
              Nu stuurt zij: 'gaat alles goed?'"
            </p>
          </InfoHelp>
        </div>
      </div>

      <InfoHelpFloating>
        <InfoHelp>
          <p className="font-semibold mb-1">Wat doet deze tool?</p>
          <p className="text-sm text-slate-300 mb-3">
            Strategie bepaalt wat je het beste kunt doen zonder emotie.
          </p>

          <p className="font-semibold mb-1">Wat plak je hier?</p>
          <p className="text-sm text-slate-300 mb-3">
            De situatie zoals die nu is.
          </p>

          <p className="font-semibold mb-1">Voorbeeld</p>
          <p className="text-sm italic text-slate-400">
            "Ik heb drie dagen niks gestuurd en zij appt ineens weer."
          </p>
        </InfoHelp>
      </InfoHelpFloating>

      {/* FEEDBACK */}
      {showFeedback && (
        <FeedbackModal
          tool="strategie"
          onClose={() => setShowFeedback(false)}
        />
      )}
    </PageShell>
  );
}
