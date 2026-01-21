"use client";

import { useEffect, useState } from "react";
import DisclaimerModal from "@/components/DisclaimerModal";

export default function HomePage() {
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("deeptone_disclaimer");
    if (accepted === "true") {
      setShowDisclaimer(false);
    }
    setReady(true);
  }, []);

  if (!ready) return null;

  if (showDisclaimer) {
    return (
      <DisclaimerModal
        onAcceptAction={() => {
          localStorage.setItem("deeptone_disclaimer", "true");
          setShowDisclaimer(false);
        }}
        onCloseAction={() => {
          setShowDisclaimer(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-6">
      <div className="max-w-4xl w-full">
        {/* HEADER */}
        <header className="flex items-center gap-5 mb-14">
          <img
            src="/logo,deeptone.png"
            alt="DeepTone logo"
            className="w-16 h-16 md:w-20 md:h-20"
          />
          <span className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Deep<span className="text-blue-500">Tone</span>
          </span>
        </header>

        {/* HERO */}
        <section className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              Ze zeggen iets.
              <br />
              <span className="text-red-500">
                Maar het betekent iets anders.
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-slate-400 font-semibold max-w-xl">
              Zie wat er écht speelt.
            </p>
          </div>

          {/* CTA */}
          <div className="space-y-2">
            <a
              href="/analyze"
              className="inline-block px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold transition"
            >
              Analyseer mijn situatie →
            </a>
            <p className="text-xs text-slate-500">
              Duurt ±30 seconden • 100% privé
            </p>
          </div>

          {/* SINGLE EXAMPLE */}
          <div className="pt-8 max-w-xl text-slate-400 text-sm md:text-base">
            <div className="border-l-2 border-slate-700 pl-4">
              <p className="font-semibold text-slate-200 mb-1">
                “Je bent echt gevoelig.”
              </p>
              <p>
                = Schuld omdraaien. Macht verschuiven.
              </p>
            </div>
          </div>

          {/* FOOTER INFO */}
          <div className="pt-8 border-t border-slate-800 space-y-2">
            <p className="text-xs text-slate-500 font-semibold">
              INLOGGEN VEREIST • VOLLEDIG PRIVÉ
            </p>
            <p className="text-sm text-slate-400 max-w-xl">
              Je analyse is alleen voor jou zichtbaar.
              <br />
              Versleuteld. Geen opslag. Geen meekijkers.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
