"use client";

import { useEffect, useState } from "react";
import DisclaimerModal from "@/components/DisclaimerModal";

export default function HomePage() {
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
              DeepTone leest tussen de regels.
              <br />
              Ziet manipulatie, spanning, macht.
              <br />
              Zegt wat je moet doen.
            </p>
          </div>

          <div className="pt-4 space-y-6 text-slate-400 text-sm md:text-base max-w-2xl">
            <div className="border-l-2 border-slate-700 pl-4">
              <p className="font-semibold text-slate-200 mb-1">
                "Waar was je?"
              </p>
              <p>
                = Ik controleer wie jij bent.
              </p>
            </div>

            <div className="border-l-2 border-slate-700 pl-4">
              <p className="font-semibold text-slate-200 mb-1">
                "Je bent echt gevoelig."
              </p>
              <p>
                = Ik draai schuld om, jij hebt het verkeerd.
              </p>
            </div>

            <div className="border-l-2 border-slate-700 pl-4">
              <p className="font-semibold text-slate-200 mb-1">
                "Iedereen doet dit."
              </p>
              <p>
                = Je bent vreemd als je hier een grens stelt.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-8 flex flex-col sm:flex-row gap-4 items-start">
            <button
              onClick={() => setShowDisclaimer(true)}
              className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold transition transform hover:scale-105"
            >
              Analyseer je eerste gesprek
            </button>

            <div className="text-slate-500 text-sm flex flex-col gap-1">
              <span className="font-semibold text-slate-400">Wat je krijgt:</span>
              <span>✓ Wat er écht speelt</span>
              <span>✓ Wat jij moet doen</span>
              <span>✓ Hoe je wint</span>
            </div>
          </div>

          {/* TRUST */}
          <div className="pt-8 border-t border-slate-800">
            <p className="text-xs text-slate-500 mb-3">
              GEEN ACCOUNT • GEEN EMAIL • NIET OPGESLAGEN
            </p>
            <p className="text-sm text-slate-400 font-medium">
              Alles wat je analyseert blijft privé.
              <br />
              Jij bepaalt wat je doet ermee.
            </p>
          </div>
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
