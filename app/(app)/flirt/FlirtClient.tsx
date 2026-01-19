"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageShell from "@/components/pageshell";
import InfoHelp from "@/components/InfoHelp";
import FeedbackModal from "@/components/FeedbackModal";
import { registerRun } from "@/lib/feedback";
import InfoHelpFloating from "@/components/InfoHelpFloating";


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
    JSON.stringify([entry, ...existing].slice(0, 5))
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-pink-900/30 text-pink-300 border border-pink-500/30">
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
  const [showFeedback, setShowFeedback] = useState(false);

  const canRun = useMemo(() => input.trim().length >= 3, [input]);

  /* === HERVATTEN VANUIT DASHBOARD === */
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

  async function run() {
    if (!canRun) {
      setError("Plak meer tekst om analyse te starten.");
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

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
      {/* INPUT CARD */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-4">
          <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-4">
            <textarea
              className="w-full min-h-[180px] resize-none bg-slate-900 border border-slate-700 rounded-xl p-4 text-base lg:text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/40"
              placeholder="Plak wat diegene stuurde (of het gesprek)…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button
              onClick={run}
              disabled={loading}
              className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-700 font-semibold disabled:opacity-50 transition"
            >
              {loading ? "Denkt…" : "Geef rizz"}
            </button>

            {error && <p className="text-sm text-red-400">{error}</p>}
            {!canRun && input.length > 0 && (
              <p className="text-xs text-slate-500">
                Plak meer tekst voor betere analyse
              </p>
            )}
          </div>

          {/* RESULT */}
          {data && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Pill>Rizz: {data.rizz_level}</Pill>
                {data.dynamic && <Pill>{data.dynamic}</Pill>}
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  Wat er nu hangt
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {data.vibe}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  Niet kapot maken
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {data.dont_overdo}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-pink-500/40 bg-pink-600/10 p-5">
                <h3 className="text-sm font-semibold text-pink-300 mb-2">
                  Stuur dit
                </h3>
                <p className="text-base font-semibold text-white leading-relaxed">
                  {data.reply_minimal}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  Iets speelser
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {data.reply_playful}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-sm font-semibold text-slate-400 mb-2">
                  Alleen als je lef hebt
                </h3>
                <p className="text-base text-white leading-relaxed">
                  {data.reply_bold}
                </p>
              </div>

              {data.why_this_works && (
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  <h3 className="text-sm font-semibold text-slate-400 mb-2">
                    Waarom dit werkt
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {data.why_this_works}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT — DESKTOP ONLY */}
        <div className="hidden lg:block w-72 shrink-0">
          <InfoHelp>
            <p className="font-semibold mb-2">Wat doet Flirt?</p>
            <p>
              Verhoogt spanning en aantrekkingskracht
              zonder needy te worden.
            </p>

            <p className="font-semibold mt-4 mb-1">Gebruik dit als:</p>
            <p className="text-sm">
              Je reactie meer impact wilt
              of spanning wilt opbouwen.
            </p>

            <p className="font-semibold mt-4 mb-1">Voorbeeld</p>
            <p className="italic text-sm">
              "Was gezellig gisteren 😉"
            </p>
          </InfoHelp>
        </div>
      </div>

      <InfoHelpFloating>
        <InfoHelp>
          <p className="font-semibold mb-1">Wat doet deze tool?</p>
          <p className="text-sm text-slate-300 mb-3">
            Flirt verhoogt spanning zonder needy of overdreven te worden.
          </p>

          <p className="font-semibold mb-1">Wat plak je hier?</p>
          <p className="text-sm text-slate-300 mb-3">
            Het laatste bericht of stukje gesprek.
          </p>

          <p className="font-semibold mb-1">Voorbeeld</p>
          <p className="text-sm italic text-slate-400">
            "Was gezellig gisteren 😉"
          </p>
        </InfoHelp>
      </InfoHelpFloating>

      {/* FEEDBACK */}
      {showFeedback && (
        <FeedbackModal
          tool="flirt"
          onClose={() => setShowFeedback(false)}
        />
      )}
    </PageShell>
  );
}
