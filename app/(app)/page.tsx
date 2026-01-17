"use client";

import { useEffect } from "react";
import DisclaimerModal from "@/components/DisclaimerModal";

export default function HomePage() {
  useEffect(() => {
    if (localStorage.getItem("deeptone_disclaimer") === "true") {
      window.location.href = "/analyze";
    }
  }, []);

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
