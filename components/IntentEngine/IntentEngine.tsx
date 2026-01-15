"use client";

import { useState } from "react";
import { ConversationView } from "./ConversationView";
import { AnalysisPanel } from "./AnalysisPanel";
import { ChatInput } from "./ChatInput";
import { analyzeConversation } from "@/lib/analyzeClient";
import type { IntentEngineResult } from "@/lib/intentEngineTypes";

type Props = {
  defaultText?: string;
};

export function IntentEngine({ defaultText = "" }: Props) {
  const [conversation, setConversation] = useState(defaultText);
  const [analysis, setAnalysis] = useState<IntentEngineResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleAnalyze(text: string) {
    setConversation(text);
    setLoading(true);

    try {
      const result = await analyzeConversation(text);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      setAnalysis({
        summary: "Fout tijdens analyse.",
        emotion: "Onbekend",
        intention: "Geen geldige interpretatie.",
        interestChance: 0,
        warmthScore: 0,
        toxicScore: 0,
        redFlags: "Geen data",
        bestReply: "Probeer het later opnieuw.",
        reasoning: "Serverfout",
      });
    }

    setLoading(false);
  }

  return (
    <div className="w-full space-y-8">
      {/* Titel + subtitel bovenaan pagina */}
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Ontdek wat iemand écht bedoelt.
        </h1>
        <p className="text-sm md:text-base text-neutral-400 max-w-2xl">
          Plak een gesprek en laat DeepTone de emotie, intentie, interesse en
          toxiciteit analyseren. Je krijgt direct een volwassen interpretatie +
          voorstel voor het beste antwoord.
        </p>
      </header>

      {/* Input card */}
      <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-xl transition-all duration-300 transform hover:-translate-y-[2px] hover:shadow-[0_0_20px_rgba(0,0,0,0.35)] animate-fadeIn">
        <ChatInput onSubmit={handleAnalyze} />
      </div>

      {/* Result grid */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-xl transition-all duration-300 transform hover:-translate-y-[2px] hover:shadow-[0_0_20px_rgba(0,0,0,0.35)] animate-fadeIn">
          <ConversationView conversation={conversation} title="Jouw gesprek" />
        </div>

        <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-xl transition-all duration-300 transform hover:-translate-y-[2px] hover:shadow-[0_0_20px_rgba(0,0,0,0.35)] animate-fadeIn">
          <AnalysisPanel data={analysis} loading={loading} />
        </div>
      </div>
    </div>
  );
}
