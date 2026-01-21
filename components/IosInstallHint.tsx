"use client";

import { useEffect, useState } from "react";

export default function IosInstallHint() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    const isIOS =
      /iphone|ipad|ipod/.test(ua) &&
      !(window as any).navigator.standalone;

    const dismissed = localStorage.getItem("ios-install-hint");

    if (isIOS && !dismissed) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 shadow-xl">
        <p className="text-white font-semibold mb-1">
          📱 DeepTone als app gebruiken
        </p>
        <p className="text-slate-300 text-sm mb-3">
          Ga naar <b>Delen</b> (⬆️) en kies{" "}
          <b>Zet op beginscherm</b>.
        </p>

        <button
          onClick={() => {
            localStorage.setItem("ios-install-hint", "1");
            setShow(false);
          }}
          className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold transition"
        >
          Begrepen
        </button>
      </div>
    </div>
  );
}
