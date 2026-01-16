"use client";

import { useEffect, useState } from "react";
import DisclaimerModal from "@/components/DisclaimerModal";

export default function StartPage() {
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("deeptone_disclaimer");
    if (accepted === "true") {
      window.location.href = "/analyze";
    } else {
      setReady(true);
    }
  }, []);

  if (!ready) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-6">
      <div className="max-w-5xl w-full">
        {/* HEADER */}
        <header className="flex items-center gap-6 mb-20">
          <img
            src="/logo,deeptone.png"
            alt="DeepTone logo"
            className="w-24 h-24 md:w-28 md:h-28"
          />
          <span className="text-5xl md:text-6xl font-extrabold tracking-tight">
            Deep
            <span className="text-blue-500">Tone</span>
          </span>
        </header>

        {/* HERO */}
        <div className="space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Lees wat er écht speelt
            <br />
            <span className="text-slate-400 text-3xl md:text-4xl font-medium">
              in gesprekken die je niet vertrouwt
            </span>
          </h1>

          <p className="text-slate-400 text-xl max-w-3xl leading-relaxed">
            DeepTone helpt je begrijpen wat mensen bedoelen,
            verbergen of subtiel sturen — zodat jij sterker,
            slimmer en rustiger reageert.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-start mt-10">
            <button
              onClick={() => setShowDisclaimer(true)}
              className="px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-semibold transition"
            >
              Start nu
            </button>

            <span className="text-slate-500 text-base mt-4 sm:mt-0">
              Geen account nodig • Gratis testfase
            </span>
          </div>
        </div>

        {/* FEATURES */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <Feature
            title="Analyseer intentie"
            text="Zie of iemand oprecht is, iets achterhoudt of jou probeert te sturen."
          />
          <Feature
            title="Slim reageren"
            text="Antwoorden die sociaal kloppen — niet wat een robot zou zeggen."
          />
          <Feature
            title="Weet wanneer je niks stuurt"
            text="Soms is stilte strategischer dan reageren."
          />
        </div>
      </div>

      {showDisclaimer && (
       <DisclaimerModal
  onAcceptAction={() => {
    localStorage.setItem("deeptone_disclaimer", "true");
    window.location.href = "/analyze";
  }}
  onCloseAction={() => setShowDisclaimer(false)}
/>

      )}
    </div>
  );
}

function Feature({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8">
      <h3 className="text-slate-100 text-lg font-semibold mb-3">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">
        {text}
      </p>
    </div>
  );
}


