"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageShell from "@/components/pageshell";
import ResultBlock from "@/components/ResultBlock";
import InfoHelp from "@/components/InfoHelp";
import { registerRun } from "@/lib/feedback";
import FeedbackModal from "@/components/FeedbackModal";

export const dynamic = "force-dynamic";


const STORAGE_KEY = "deeptone_conversations";
const INPUT_KEY = "deeptone_input";

type FlirtResult = {
  rizz_level: string;
  vibe: string;
  dont_overdo: string;
  reply_minimal: string;
  reply_playful: string;
  reply_bold: string;
  dynamic?: string;
  why_this_works?: string;
};

function saveConversation(tool: string, input: string, result: any) {
  const stored = sessionStorage.getItem(STORAGE_KEY);
  const existing = stored ? JSON.parse(stored) : [];

  const entry = {
    id: crypto.randomUUID(),
    tool,
    input,
    result,
    time: new Date().toISOString(),
  };

  sessionStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([entry, ...existing].slice(0, 10))
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-200">
      {children}
    </span>
  );
}

export default function FlirtPage() {
  const searchParams = useSearchParams();

  const [input, setInput] = useState("");
  const [data, setData] = useState<FlirtResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showWhy, setShowWhy] = useState(false);

  // ✅ HIER HOORT HIJ
  const [showFeedback, setShowFeedback] = useState(false);
  

  /* === HERVATTEN VIA DASHBOARD === */
  useEffect(() => {
    const id = searchParams.get("resume");
    if (!id) return;

    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    const conversations = JSON.parse(stored);
    const convo = conversations.find((c: any) => c.id === id);

    if (convo) {
      setInput(convo.input || "");
      setData(convo.result || null);
    }
  }, [searchParams]);

  /* === INPUT VAN ANALYZER === */
  useEffect(() => {
    const storedInput = sessionStorage.getItem(INPUT_KEY);
    if (storedInput && !input) {
      setInput(storedInput);
    }
  }, []);

  const canRun = useMemo(() => input.trim().length >= 3, [input]);

  async function run() {
    setLoading(true);
    setError(null);
    setData(null);
    setShowWhy(false);

    try {
      const res = await fetch("/api/flirt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "API error");

      const result = json.result as FlirtResult;
      setData(result);

      // ✅ FEEDBACK TRIGGER
      if (registerRun()) {
        setShowFeedback(true);
      }
     


      saveConversation("Flirt", input, result);
      sessionStorage.removeItem(INPUT_KEY);
    } catch (e: any) {
      setError(e.message || "Er ging iets mis.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell
      title="Flirt / Rizz"
      subtitle="Spanning omhoog, zonder needy of cringe."
    >
      {/* INPUT */}
      <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-5">
        <div className="flex flex-col lg:flex-row gap-3">

          <textarea
            className="flex-1 h-36 resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-sm"
            placeholder="Plak wat diegene stuurde (of het gesprek)…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <InfoHelp>
            <p className="font-semibold mb-1">Wat doet dit?</p>
            <p>Analyseert spanning en geeft je de beste reply.</p>
            <p className="font-semibold mt-3 mb-1">Voorbeeld</p>
            <p className="italic">“Was gezellig gisteren 😉”</p>
          </InfoHelp>
        </div>

        <button
          onClick={run}
          disabled={loading || !canRun}
          className="w-full mt-4 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 font-semibold disabled:opacity-50"
        >
          {loading ? "Denkt…" : "Geef rizz"}
        </button>

        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      </div>

      {/* FEEDBACK MODAL */}
      {showFeedback && (
  <FeedbackModal
    tool="flirt"
    onClose={() => setShowFeedback(false)}
  />
)}


      {/* RESULT */}
      {data && (
        <div className="mt-6 space-y-4">
          <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-5">
            <div className="flex flex-col lg:flex-row gap-4">

              <Pill>Rizz: {data.rizz_level}</Pill>
              {data.dynamic && <Pill>{data.dynamic}</Pill>}
            </div>
          </div>

          <ResultBlock title="Wat er nu hangt" text={data.vibe} />
          <ResultBlock title="Niet kapot maken" text={data.dont_overdo} />
          <ResultBlock title="Stuur dit" text={data.reply_minimal} />
          <ResultBlock title="Iets speelser" text={data.reply_playful} />
          <ResultBlock title="Alleen als je lef hebt" text={data.reply_bold} />
          {data.why_this_works && (
            <ResultBlock title="Waarom dit werkt" text={data.why_this_works} />
          )}
        </div>
      )}
    </PageShell>
  );
}
