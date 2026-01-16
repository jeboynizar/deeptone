"use client";

import { useState } from "react";
import PageShell from "@/components/pageshell";
import { useRouter } from "next/navigation";
import InfoHelp from "@/components/InfoHelp";

export const dynamic = "force-dynamic";

export default function AnalyzePage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  async function run() {
    setError(null);
    setResult(null);

    if (text.trim().length < 5) {
      setError("Plak iets meer context.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Analyse mislukt");
      }

      setResult(data.result);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function goToTool() {
    if (!result?.best_next_tool) return;

    // 🔑 input meenemen
    sessionStorage.setItem("deeptone_input", text);

    router.push(`/${result.best_next_tool}`);
  }

  return (
    <PageShell
      title="Analyzer"
      subtitle="Wat speelt hier écht — en wat moet je nu doen?"

    >
      <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-5">
       <InfoHelp>
            <p className="font-semibold mb-1">Wat doet deze tool?</p>
            <p>
              De Analyzer kijkt wat er écht speelt en stuurt je automatisch
              door naar de juiste tool.
            </p>

            <p className="font-semibold mt-3 mb-1">Wat plak je?</p>
            <p>Één bericht of korte situatie.</p>

            <p className="font-semibold mt-3 mb-1">Voorbeeld</p>
            <p className="italic">“Ze reageert ineens korter dan eerst.”</p>
          </InfoHelp>
        </div>
        <textarea
          className="w-full h-40 bg-slate-900 border border-slate-700 rounded-xl p-4 text-sm"
          placeholder="Plak een bericht of situatie…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          onClick={run}
          disabled={loading}
          className="w-full mt-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50"
        >
          {loading ? "Denkt…" : "Analyseer"}
        </button>

        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      {result && (
        <div className="mt-6 space-y-4">
          <Block title="Wat er speelt">{result.core_issue}</Block>
          <Block title="Signaal">{result.signal}</Block>

          <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-5">
            <p className="text-sm text-slate-300 mb-2">
              Beste volgende stap:
            </p>
            <p className="text-lg font-semibold text-white mb-3">
              {result.best_next_tool.toUpperCase()}
            </p>
            <p className="text-sm text-slate-300 mb-4">
              {result.why_this_tool}
            </p>

            <button
              onClick={goToTool}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold"
            >
              Ga naar {result.best_next_tool}
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: string;
}) {
  return (
    <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-5">
      <h3 className="text-sm font-semibold text-slate-300 mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-100">{children}</p>
    </div>
  );
}
