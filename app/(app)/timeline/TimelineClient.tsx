"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import { saveConversation } from "@/lib/conversations";
import InfoHelpFloating from "@/components/InfoHelpFloating";


type TimelineResult = {
  pattern: string;
  direction: string;
  key_moment: string;
  power_shift: string;
  what_this_leads_to: string;
  best_move_now: string;
};

export default function TimelinePage() {
  const [mode, setMode] = useState<"per_person" | "summary">("per_person");
  const [other, setOther] = useState("");
  const [you, setYou] = useState("");
  const [summary, setSummary] = useState("");
  const [result, setResult] = useState<TimelineResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const canRun =
    mode === "per_person"
      ? other.trim().length > 5 && you.trim().length > 5
      : summary.trim().length > 10;

  async function run() {
    if (!canRun) {
      setError("Geef iets meer context voor een goede analyse.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/timeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "per_person"
            ? { mode, other, you }
            : { mode, summary }
        ),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Timeline analyse mislukt");
      }

      setResult(data.result);

      saveConversation(
        "Timeline",
        mode === "summary" ? summary : `${other} | ${you}`,
        data.result
      );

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
    <PageShell title="Timeline" subtitle="Zie patronen, timing en richting.">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT */}
        <div className="flex-1 space-y-4">
          {/* MODE SWITCH */}
          <div className="flex gap-2">
            <button
              onClick={() => setMode("per_person")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                mode === "per_person"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              Per persoon
            </button>
            <button
              onClick={() => setMode("summary")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                mode === "summary"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-800 text-slate-300"
              }`}
            >
              Samenvatting
            </button>
          </div>

          {/* INPUT CARD */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-4">
            {mode === "per_person" ? (
              <div className="flex flex-col lg:flex-row gap-4">
                <textarea
                  className="flex-1 min-h-[160px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm"
                  placeholder="🧍 Berichten van de ander"
                  value={other}
                  onChange={(e) => setOther(e.target.value)}
                />
                <textarea
                  className="flex-1 min-h-[160px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm"
                  placeholder="🧍‍♂️ Jouw berichten"
                  value={you}
                  onChange={(e) => setYou(e.target.value)}
                />
              </div>
            ) : (
              <textarea
                className="w-full min-h-[180px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm"
                placeholder="✍️ Korte samenvatting van wat er speelt"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
            )}

            <button
              onClick={run}
              disabled={loading || !canRun}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-semibold disabled:opacity-40"
            >
              {loading ? "Analyseert…" : "Analyseer timeline"}
            </button>

            {error && (
              <p className="text-sm text-red-400">{error}</p>
            )}
          </div>

          {/* RESULT */}
          {result && <TimelineResultView result={result} />}
        </div>

        {/* RIGHT — DESKTOP ONLY */}
        <div className="hidden lg:block w-72 shrink-0">
          <InfoHelp>
            <p className="font-semibold mb-2">Wat doet Timeline?</p>
            <p>
              Timeline laat zien waar dit naartoe beweegt
              als je niets verandert.
            </p>

            <p className="font-semibold mt-4 mb-1">Gebruik dit als:</p>
            <p className="text-sm">
              Je twijfelt of wachten
              of actie nemen slim is.
            </p>

            <p className="font-semibold mt-4 mb-1">Voorbeeld</p>
            <p className="italic text-sm">
              "Eerst veel contact,
              nu steeds latere reacties."
            </p>
          </InfoHelp>
        </div>
      </div>

      <InfoHelpFloating>
        <InfoHelp>
          <p className="font-semibold mb-1">Wat doet deze tool?</p>
          <p className="text-sm text-slate-300 mb-3">
            Timeline laat zien waar dit contact naartoe beweegt.
          </p>

          <p className="font-semibold mb-1">Wat plak je hier?</p>
          <p className="text-sm text-slate-300 mb-3">
            Berichten per persoon of een korte samenvatting.
          </p>

          <p className="font-semibold mb-1">Voorbeeld</p>
          <p className="text-sm italic text-slate-400">
            "Eerst veel contact, nu steeds kortere reacties."
          </p>
        </InfoHelp>
      </InfoHelpFloating>

      {showFeedback && (
        <FeedbackModal
          tool="timeline"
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
      <p className="text-sm text-slate-100 leading-relaxed">
        {children}
      </p>
    </div>
  );
}

function TimelineResultView({ result }: { result: TimelineResult }) {
  return (
    <div className="mt-6 grid gap-4">
      <Block title="🔁 Het patroon">{result.pattern}</Block>

      <div className="grid md:grid-cols-2 gap-4">
        <Block title="➡️ Richting">{result.direction}</Block>
        <Block title="⚖️ Machtsverschuiving">{result.power_shift}</Block>
      </div>

      <Block title="⏱ Beslissend moment">{result.key_moment}</Block>

      <Block title="🔮 Waar dit naartoe gaat">
        {result.what_this_leads_to}
      </Block>

      <div className="rounded-2xl border border-indigo-500 bg-indigo-600/20 p-5">
        <h3 className="text-sm font-semibold text-indigo-300 mb-2">
          Beste zet nu
        </h3>
        <p className="text-base font-semibold text-white">
          {result.best_move_now}
        </p>
      </div>
    </div>
  );
}
