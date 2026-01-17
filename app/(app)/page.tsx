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
        <h1 className="text-5xl font-bold mb-6">
          Lees wat er écht speelt
        </h1>

        <p className="text-slate-400 mb-8">
          Echte menselijke inzichten, aangedreven door AI.
        </p>

        <button
          onClick={() => setShowDisclaimer(true)}
          className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold"
        >
          Start nu
        </button>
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
