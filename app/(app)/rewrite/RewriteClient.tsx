"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import InfoHelpFloating from "@/components/InfoHelpFloating";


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
              className="w-full min-h-[140px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
              placeholder="📩 Wat kreeg je?"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            <textarea
              className="w-full min-h-[110px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40"
              placeholder="🎯 Wat wil jij duidelijk maken?"
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
            />

            <button
              onClick={run}
              disabled={loading || !canRun}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold disabled:opacity-40 transition"
            >
              {loading ? "Denkt…" : "Maak antwoord"}
            </button>

            {error && <p className="text-sm text-red-400">{error}</p>}
            {!canRun && (text.length > 0 || intent.length > 0) && (
              <p className="text-xs text-slate-500">
                Vul beide velden in om verder te gaan
              </p>
            )}
          </div>

          {/* RESULT */}
          {result && (
            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  💬 Direct
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {result.direct}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  😌 Rustig
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {result.calm}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-purple-500/40 bg-purple-600/10 p-5">
                <h3 className="text-sm font-semibold text-purple-300 mb-2">
                  😏 Zelfverzekerd
                </h3>
                <p className="text-base font-semibold text-white leading-relaxed">
                  {result.confident}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  🧠 Waarom dit werkt
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {result.why}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — DESKTOP ONLY */}
        <div className="hidden lg:block w-72 shrink-0">
          <InfoHelp>
            <p className="font-semibold mb-2">Wat doet Rewrite?</p>
            <p>
              Helpt je reageren zonder
              ruzie, uitleg of ongemak.
            </p>

            <p className="font-semibold mt-4 mb-1">Gebruik dit als:</p>
            <p className="text-sm">
              Je iets wil zeggen
              maar niet wil escaleren.
            </p>

            <p className="font-semibold mt-4 mb-1">Voorbeeld</p>
            <p className="italic text-sm">
              "Waar was je?" → rustig terugkomen
            </p>
          </InfoHelp>
        </div>
      </div>

      <InfoHelpFloating>
        <InfoHelp>
          <p className="font-semibold mb-1">Wat doet deze tool?</p>
          <p className="text-sm text-slate-300 mb-3">
            Rewrite helpt je reageren zonder ruzie of uitleg.
          </p>

          <p className="font-semibold mb-1">Wat plak je hier?</p>
          <p className="text-sm text-slate-300 mb-3">
            Het bericht + wat jij duidelijk wilt maken.
          </p>

          <p className="font-semibold mb-1">Voorbeeld</p>
          <p className="text-sm italic text-slate-400">
            "Bericht: 'Waarom reageer je zo laat?' — Intentie: rustig blijven"
          </p>
        </InfoHelp>
      </InfoHelpFloating>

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
