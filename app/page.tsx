// app/page.tsx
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
      {/* jouw content */}
    </div>
  );
}
