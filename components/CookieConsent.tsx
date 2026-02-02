"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ConsentState = "unknown" | "accepted" | "declined";

const STORAGE_KEY = "deeptone_cookie_consent";
const COOKIE_NAME = "deeptone_consent";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

function applyDataset(state: ConsentState) {
  if (typeof document === "undefined") return;
  if (state === "unknown") {
    document.documentElement.removeAttribute("data-cookie-consent");
    return;
  }
  document.documentElement.dataset.cookieConsent = state;
}

export default function CookieConsent() {
  const [state, setState] = useState<ConsentState>("unknown");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "accepted" || saved === "declined") {
      setState(saved);
      applyDataset(saved);
    }
  }, []);

  const setChoice = (value: "accepted" | "declined") => {
    setState(value);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, value);
      document.cookie = `${COOKIE_NAME}=${value}; path=/; max-age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
    }
    applyDataset(value);
  };

  if (state !== "unknown") return null;

  return (
    <div className="fixed bottom-4 inset-x-0 flex justify-center z-50 px-4">
      <div className="max-w-3xl w-full bg-slate-900/95 border border-slate-800 shadow-xl shadow-black/30 rounded-2xl px-5 py-4 flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
        <div className="flex-1 text-sm text-slate-200 leading-relaxed">
          <p className="font-semibold text-white">Cookies & privacy</p>
          <p className="text-slate-300 text-sm mt-1">
            We use essential cookies to run DeepTone and remember your choices. Optional scripts will stay off unless you accept. See the <Link href="/cookies" className="underline text-sky-300 hover:text-sky-200">cookie page</Link> for details.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => setChoice("declined")}
            className="px-4 py-2 rounded-xl border border-slate-700 text-slate-100 hover:border-slate-500 transition"
          >
            Decline
          </button>
          <button
            onClick={() => setChoice("accepted")}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-lg shadow-blue-600/30 transition"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
