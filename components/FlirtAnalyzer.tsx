"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ResultBlock from "./ResultBlock";


function logConversation(
  tool: string,
  input: string,
  result?: any
) {
  const existing = JSON.parse(
    sessionStorage.getItem("deeptone_conversations") || "[]"
  );

  const entry = { 
    id: crypto.randomUUID(),
    tool,
    input,
    result,
    time: new Date().toISOString(),
  };

  sessionStorage.setItem(
    "deeptone_conversations",
    JSON.stringify([entry, ...existing].slice(0, 5))
  );
}

export default function FlirtAnalyzer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const params = useSearchParams();

  useEffect(() => {
    const stored = sessionStorage.getItem("deeptone_input");
    if (stored && !text) {
      setText(stored);
    }
  }, []);

  useEffect(() => {
    const id = params.get("resume");
    if (!id) return;

    const stored = JSON.parse(
      sessionStorage.getItem("deeptone_conversations") || "[]"
    );

    const convo = stored.find((c: any) => c.id === id);
    if (convo) {
      setText(convo.input);
      setResult(convo.result || null);
    }
  }, [params]);

  async function analyze() {

    try {
      // Fake analyse (placeholder)
      await new Promise((r) => setTimeout(r, 500));
      setResult("🔥 Dit gesprek is speels en licht flirterig.");
      logConversation("flirt-analyzer", text, "🔥 Dit gesprek is speels en licht flirterig.");

      // 🔥 ABSOLUTE URL — DIT IS DE FIX
      const res = await fetch(
        `${window.location.origin}/api/use-trial`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ feature: "flirt" }),
        }
      );

      if (!res.ok) {
        throw new Error("Trial request failed");
      }
      sessionStorage.removeItem("deeptone_input");
    } catch (err) {
      console.error(err);
      alert("Er ging iets mis bij analyseren.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Flirt / Rizz Analyse</h1>

      <textarea
        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm mb-4"
        rows={8}
        placeholder="Plak hier het gesprek…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={analyze}
        disabled={loading}
        className="bg-pink-500 hover:bg-pink-600 disabled:opacity-50 px-4 py-2 rounded-lg font-semibold"
      >
        {loading ? "Analyseren…" : "Analyseer"}
      </button>

      {result && (
        <div className="mt-4">
          <ResultBlock title="Flirt Analyse" text={result} />
        </div>
      )}
    </div>
  );
}
