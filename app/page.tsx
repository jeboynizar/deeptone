// app/page.tsx
"use client";

import { useEffect, useState } from "react";
import DisclaimerModal from "@/components/DisclaimerModal";

export default function HomePage() {
  const [ready, setReady] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);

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
    <div className="min-h-screen flex items-center justify-center">
      <button
        onClick={() => setShowDisclaimer(true)}
        className="px-6 py-3 bg-blue-600 rounded-xl"
      >
        Start nu
      </button>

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
