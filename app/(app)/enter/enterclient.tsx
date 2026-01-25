"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DisclaimerModal from "@/components/DisclaimerModal";

export default function EntryPage() {
  const router = useRouter();
  const [step, setStep] = useState<"disclaimer" | "login">("disclaimer");

  useEffect(() => {
    const accepted =
      localStorage.getItem("deeptone_disclaimer") === "true";

    if (accepted) {
      setStep("login");
    }
  }, []);

  function finishEntry() {
    const redirect =
      localStorage.getItem("deeptone_redirect_after_entry") || "/dashboard";

    localStorage.removeItem("deeptone_redirect_after_entry");
    router.push(redirect);
  }

  if (step === "disclaimer") {
    return (
      <DisclaimerModal
        onAcceptAction={() => {
          localStorage.setItem("deeptone_disclaimer", "true");
          setStep("login");
        }}
        onCloseAction={() => router.push("/")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full space-y-6">
        <h1 className="text-3xl font-bold">
          Welkom bij DeepTone
        </h1>

        <p className="text-slate-400">
          Log in om verder te gaan.
        </p>

        {/* ⬇️ vervang dit later door echte auth */}
        <button
          onClick={() => {
            localStorage.setItem("deeptone_logged_in", "true");
            finishEntry();
          }}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold transition"
        >
          Ga verder
        </button>
      </div>
    </div>
  );
}
