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
      setReady(true);
    } else {
      setReady(true);
    }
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
      <div className="max-w-5xl w-full">
        {/* HEADER */}
        <header className="flex items-center gap-6 mb-16 md:mb-24">
          <img
            src="/logo,deeptone.png"
            alt="DeepTone logo"
            className="w-20 h-20 md:w-28 md:h-28"
          />
          <span className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Deep<span className="text-blue-500">Tone</span>
          </span>
        </header>

        {/* HERO */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              Ze zeggen iets.
              <br />
              <span className="text-red-500">Ze bedoelen iets anders.</span>
              <br />
              Jij weet het niet.
            </h1>

            <p className="text-lg md:text-2xl text-slate-300 font-semibold max-w-3xl leading-relaxed">
              DeepTone analyseert wat er tussen de regels staat.
              <br />
              Manipulatie, spanning, macht — alles wordt zichtbaar.
              <br />
              Je krijgt een duidelijke volgende stap.
            </p>
          </div>

          <div className="pt-4 space-y-6 text-slate-400 text-sm md:text-base max-w-2xl">
            <div className="border-l-2 border-slate-700 pl-4">
              <p className="font-semibold text-slate-200 mb-1">
                "Waar was je?"
              </p>
              <p>
                = Ik controleer wie jij bent. Grenzen stellen.
              </p>
            </div>

            <div className="border-l-2 border-slate-700 pl-4">
              <p className="font-semibold text-slate-200 mb-1">
                "Je bent echt gevoelig."
              </p>
              <p>
                = Schuld omdraaien. Dit is toxiciteit. Weerstaan.
              </p>
            </div>

            <div className="border-l-2 border-slate-700 pl-4">
              <p className="font-semibold text-slate-200 mb-1">
                "Iedereen doet dit."
              </p>
              <p>
                = Je bent raar als je hier tegen gaat. Blijf sterk.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-8 flex flex-col sm:flex-row gap-4 items-start">
            <button
              onClick={() => setShowDisclaimer(true)}
              className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold transition"
            >
              Start Analyzer
            </button>

            <div className="text-slate-500 text-sm flex flex-col gap-1">
              <span className="font-semibold text-slate-400">Je krijgt:</span>
              <span>✓ Harde analyse van wat speelt</span>
              <span>✓ Duidelijke volgende stap</span>
              <span>✓ Hoe je je positie sterker maakt</span>
            </div>
          </div>

          {/* INFO */}
          <div className="pt-8 border-t border-slate-800 space-y-3">
            <p className="text-xs text-slate-500 font-semibold">
              VEREIST INLOGGEN • PRIVÉ EN VEILIG
            </p>
            <p className="text-sm text-slate-400">
              Je kunt inloggen met je Google account of email.
              <br />
              Alle analyses zijn versleuteld en alleen voor jou zichtbaar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
