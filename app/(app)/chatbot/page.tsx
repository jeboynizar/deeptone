"use client";

import { useState, useEffect } from "react";
import { usePlan } from "@/lib/plan";

export const dynamic = "force-dynamic";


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

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatbotPage() {
  const { isPro, isUltra } = usePlan();
  const isFree = !isPro && !isUltra;

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("deeptone_input");
    if (stored && !input) {
      setInput(stored);
    }
  }, [input]);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage: ChatMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      const data = await res.json();

      let assistantText = "";

      if (isFree) {
        assistantText =
          data.summary || "Ik heb je bericht geanalyseerd.";
      } else {
        assistantText =
          `Samenvatting:\n${data.summary ?? "-"}\n\n` +
          `Emotie:\n${data.emotie ?? "-"}\n\n` +
          `Beste antwoord:\n${data.beste_antwoord ?? "-"}`;
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: assistantText },
      ]);

      logConversation("chatbot", input, data);
      sessionStorage.removeItem("deeptone_input");
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Er ging iets mis, probeer het opnieuw.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-80px)] bg-slate-900/80 rounded-2xl border border-slate-700/80 shadow-2xl">
        {/* header */}
        <div className="px-5 py-4 border-b border-slate-700 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-blue-500/20 flex items-center justify-center text-xl">
              💬
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-50">
                DeepTone Chat
              </h1>
              <p className="text-[11px] text-slate-400">
                Stel vragen over je situatie en krijg direct analyse + advies.
              </p>
            </div>
          </div>

          {isFree && (
            <span className="text-[10px] rounded-full px-2 py-1 bg-slate-800 text-slate-300 border border-slate-600">
              Free mode · alleen basis samenvatting
            </span>
          )}
        </div>

        {/* chat area */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {messages.length === 0 && (
            <p className="text-sm text-slate-400">
              Begin met iets als:{" "}
              <span className="italic text-slate-300">
                “Ze reageert kort, wat zegt dat over haar interesse?”
              </span>
            </p>
          )}

          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${
                m.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] whitespace-pre-wrap text-[13px] rounded-2xl px-3 py-2 shadow-sm ${
                  m.role === "user"
                    ? "bg-blue-600 text-white rounded-br-sm"
                    : "bg-slate-800 text-slate-100 rounded-bl-sm"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-800 text-slate-300 text-xs px-3 py-2 rounded-2xl">
                DeepTone is aan het nadenken…
              </div>
            </div>
          )}
        </div>

        {/* input */}
        <div className="border-t border-slate-700 p-3">
          <div className="flex items-end gap-2">
            <textarea
              className="flex-1 max-h-32 min-h-[40px] text-sm rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/60 text-slate-100"
              placeholder="Typ je bericht (Enter = sturen, Shift+Enter = nieuwe regel)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:bg-blue-400 shadow-md"
            >
              Verstuur
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
