"use client";

import { useEffect, useState } from "react";
import DisclaimerModal from "@/components/DisclaimerModal";

export default function HomePage() {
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
    <main className="min-h-screen flex items-center justify-center">
      <h1>Lees wat er écht speelt</h1>

      <DisclaimerModal
        onAcceptAction={() => {
          localStorage.setItem("deeptone_disclaimer", "true");
          window.location.href = "/analyze";
        }}
        onCloseAction={() => {}}
      />
    </main>
  );
}
