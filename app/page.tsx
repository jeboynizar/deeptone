"use client";

import { useState } from "react";

type Insight = {
  title: string;
  value: string;
  subtitle?: string;
};

type InsightGroup = {
  label: string;
  items: Insight[];
};

const mainInsight: Insight = {
  title: "Hoofdtoon",
  value: "afstandelijk",
  subtitle: "Dit bericht houdt emotionele afstand.",
};

const deepInsights: InsightGroup[] = [
  {
    label: "Toon & emotie",
    items: [
      { title: "Toon", value: "afstandelijk" },
      { title: "Emotie", value: "lage betrokkenheid" },

      },
      {
        label: "Strategie",
        items: [
          { title: "Strategie", value: "conflictvermijding" },
          { title: "Risico", value: "misinterpretatie" },
          { title: "Notitie", value: "Dit laat ruimte voor meerdere interpretaties." },
        ],
      },
      {
        label: "Toxiciteit",
        items: [
          { title: "Signaal", value: "geen directe toxiciteit" },
          { title: "Let op", value: "passief ontwijken kan frustratie oproepen" },
        ],
      },
      {
        label: "Flirt",
        items: [
          { title: "Aantrekkingsniveau", value: "laag" },
          { title: "Kans", value: "vraag om concreet plan voor meer verbinding" },
        ],
      },
      {
        label: "Timeline",
        items: [
          { title: "Patroon", value: "uitstellen / ontwijken" },
          { title: "Volgende stap", value: "vraag om duidelijke follow-up" },
        ],
      },
    ];

    export default function HomePage() {
      const [text, setText] = useState("");
      const [showResult, setShowResult] = useState(false);

      function handleAnalyze() {
        setShowResult(true);
      }

      return (
        <main className="min-h-screen bg-gradient-to-b from-slate-950 via-black to-black text-white">
          <header className="max-w-6xl mx-auto px-6 pt-14 pb-6">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold tracking-tight">
                Deep<span className="text-blue-400">Tone</span>
              </span>
              <span className="text-xs text-slate-400">AI-analyse · geen opslag</span>
            </div>
          </header>

          <section className="max-w-4xl mx-auto px-6 pb-16">
            <div className="text-center space-y-4">
              <p className="text-sm uppercase tracking-[0.32em] text-slate-300">DeepTone</p>
              <h1 className="text-4xl md:text-5xl font-extrabold">Ontdek wat er onder de woorden gebeurt.</h1>
              <p className="text-lg text-slate-300">Analyseer toon, intentie en verborgen strategie in tekst.</p>
            </div>

            <div className="mt-10 space-y-4">
              <textarea
                className="w-full h-48 bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white text-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="Plak hier een bericht of gesprek…"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <button
                onClick={handleAnalyze}
                className="w-full md:w-auto px-6 py-3 rounded-full bg-yellow-300 text-black font-semibold text-lg hover:bg-yellow-200 transition"
              >
                🔍 Analyseer tekst
              </button>
            </div>
          </section>

          {showResult && (
            <section className="max-w-4xl mx-auto px-6 pb-16 space-y-6">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
                <p className="text-xs uppercase text-slate-400 font-semibold">Hoofdinzicht</p>
                <h2 className="mt-2 text-3xl font-bold">
                  {mainInsight.title}: <span className="text-blue-300">{mainInsight.value}</span>
                </h2>
                {mainInsight.subtitle && (
                  <p className="mt-2 text-lg text-slate-200">{mainInsight.subtitle}</p>
                )}
              </div>

              <div className="space-y-3">
                {deepInsights.map((group, idx) => (
                  <details key={group.label} className="group rounded-2xl border border-slate-800 bg-slate-950">
                    <summary className="cursor-pointer select-none px-4 py-3 flex items-center justify-between text-slate-200 font-semibold">
                      {group.label}
                      <span className="text-slate-500 group-open:hidden">▸</span>
                      <span className="text-slate-500 hidden group-open:block">▾</span>
                    </summary>
                    <div className="px-4 pb-4 space-y-1">
                      {group.items.map((item, i) => (
                        <div key={`${idx}-${i}`} className="flex items-start justify-between gap-3">
                          <span className="text-slate-400 text-sm">{item.title}</span>
                          <span className="text-slate-100 text-sm text-right">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-3">
                <p className="text-sm font-semibold text-white">Wil je dit anders laten overkomen?</p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-500">✏️ Herschrijf neutraler</button>
                  <button className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-500">🔥 Herschrijf assertiever</button>
                  <button className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-500">💬 Herschrijf warmer</button>
                </div>
              </div>
            </section>
          )}

          <footer className="max-w-4xl mx-auto px-6 pb-16 text-sm text-slate-400 space-y-1">
            <p>Tekst wordt niet opgeslagen. AI-gebaseerde analyse.</p>
            <p>Gemaakt door Xerova — deeptone@xerova.info — KVK 99634546.</p>
          </footer>
        </section>
      )}

      <footer className="max-w-4xl mx-auto px-6 pb-16 text-sm text-slate-400 space-y-1">
        <p>Tekst wordt niet opgeslagen. AI-gebaseerde analyse.</p>
        <p>Gemaakt door Xerova — deeptone@xerova.info — KVK 99634546.</p>
      </footer>
    </main>
  );
}