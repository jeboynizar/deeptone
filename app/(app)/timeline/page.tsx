"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import { saveConversation } from "@/lib/conversations";

export const dynamic = "force-dynamic";


type TimelineResult = {
  pattern: string;
  direction: string;
  key_moment: string;
  power_shift: string;
  what_this_leads_to: string;
  best_move_now: string;
};


export default function TimelinePage() {
  const [mode, setMode] = useState<"summary" | "per_person">("per_person");
  const [other, setOther] = useState("");
  const [you, setYou] = useState("");
  const [summary, setSummary] = useState("");
  const [result, setResult] = useState<TimelineResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
const [showFeedback, setShowFeedback] = useState(false);

  async function run() {  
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
      if (!res.ok) throw new Error(data.error || "API error");
     setResult(data.result);
     saveConversation(
  "Timeline",
  mode === "summary" ? summary : `${other} | ${you}`,
result);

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
      title="Timeline"
      subtitle="Zie patronen en timing."
    >
      <div className="flex gap-4">
        {/* INPUT FIELDS */}
        <div className="flex-1">
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => setMode("per_person")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                mode === "per_person" ? "bg-purple-600" : "bg-slate-800"
              }`}
            >
              Per persoon
            </button>
            <button
              onClick={() => setMode("summary")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                mode === "summary" ? "bg-purple-600" : "bg-slate-800"
              }`}
            >
              Samenvatting
            </button>
          </div>

          {mode === "per_person" ? (
            <div className="grid md:grid-cols-2 gap-4">
              <textarea
                className="w-full h-40 bg-slate-900 border border-slate-800 rounded-xl p-4"
                placeholder="🧍 Berichten van de ander"
                value={other}
                onChange={(e) => setOther(e.target.value)}
              />
              <textarea
                className="w-full h-40 bg-slate-900 border border-slate-800 rounded-xl p-4"
                placeholder="🧍‍♂️ Jouw berichten"
                value={you}
                onChange={(e) => setYou(e.target.value)}
              />
            </div>
          ) : (
            <textarea
              className="w-full h-40 bg-slate-900 border border-slate-800 rounded-xl p-4"
              placeholder="✍️ Korte samenvatting van wat er speelt"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          )}

          <button
            onClick={run}
            disabled={loading}
            className="w-full mt-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-semibold disabled:opacity-50"
          >
            {loading ? "Analyseert…" : "Analyseer timeline"}
          </button>

          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

          {/* RESULT */}
          {result && <TimelineResultView result={result} />}
        </div>

        {/* INFO HELP */}
        <div className="flex-none w-1/9">
          <InfoHelp>
            <p className="font-semibold mb-1">Wat doet Timeline?</p>
            <p>
              Timeline laat zien waar dit heen gaat
              als je iets doet — of juist niets.
            </p>

            <p className="font-semibold mt-3 mb-1">Wat plak je?</p>
            <p>
              Je kunt kiezen:
              <br />• Een korte samenvatting
              <br />• Of berichten per persoon
            </p>

            <p className="font-semibold mt-3 mb-1">Voorbeeld (kort)</p>
            <p className="italic">
              “Eerst veel contact, nu reageert ze later.”
            </p>
          </InfoHelp>
        </div>
{showFeedback && (
  <FeedbackModal
    tool="timeline"
    onClose={() => setShowFeedback(false)}
  />
)}


      </div>
    </PageShell>
  );
}
function Block({ title, children }: { title: string; children: string }) {
  return (
    <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-5">
      <h3 className="text-sm font-semibold text-slate-400 mb-2">{title}</h3>
      <p className="text-sm text-slate-100 leading-relaxed">
        {children}
      </p>
    </div>
  );
}

function TimelineResultView({ result }: { result: any }) {
  return (
    <div className="mt-6 space-y-5">
      <Block title="Wat is het patroon">
        {result.pattern}
      </Block>

      <div className="grid md:grid-cols-2 gap-4">
        <Block title="Richting">
          {result.direction}
        </Block>
        <Block title="Machtsverschuiving">
          {result.power_shift}
        </Block>
      </div>

      <Block title="Beslissend moment">
        {result.key_moment}
      </Block>

      <Block title="Waar dit naartoe gaat">
        {result.what_this_leads_to}
      </Block>

      <div className="bg-indigo-600/20 border border-indigo-500 rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-indigo-300 mb-2">
          Beste zet nu
        </h3>
        <p className="text-sm text-white font-semibold">
          {result.best_move_now}
        </p>
      </div>
    </div>
  );
}
