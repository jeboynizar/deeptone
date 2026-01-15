"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageShell from "@/components/pageshell";

const STORAGE_KEY = "deeptone_conversations";
const INPUT_KEY = "deeptone_input";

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

export default function ToolPage({
  tool,
  title,
  subtitle,
  api,
  renderResultAction,
}: {
  tool: string;
  title: string;
  subtitle: string;
  api: string;
  renderResultAction: (data: any) => React.ReactNode;
}) {
  const searchParams = useSearchParams();

  const [input, setInput] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔁 hervatten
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

  // 🔁 meenemen vanuit analyzer
  useEffect(() => {
    const stored = sessionStorage.getItem(INPUT_KEY);
    if (stored && !input) {
      setInput(stored);
    }
  }, []);

  const canRun = useMemo(() => input.trim().length >= 3, [input]);

  async function run() {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "API error");

      setData(json.result);
      saveConversation(tool, input, json.result);
      sessionStorage.removeItem(INPUT_KEY);
    } catch (e: any) {
      setError(e.message || "Er ging iets mis.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell title={title} subtitle={subtitle}>
      <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-5">
        <textarea
          className="w-full h-36 bg-slate-900 border border-slate-700 rounded-xl p-4 text-sm"
          placeholder="Plak het gesprek of bericht…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={run}
          disabled={loading || !canRun}
          className="w-full mt-4 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold disabled:opacity-50"
        >
          {loading ? "Denkt…" : "Analyseer"}
        </button>

        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      </div>

      {data && <div className="mt-6">{renderResultAction(data)}</div>}
    </PageShell>
  );
}
