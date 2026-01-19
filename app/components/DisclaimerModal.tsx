"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

type DisclaimerModalProps = {
  onAcceptAction?: () => void;
  onCloseAction?: () => void;
};

export default function DisclaimerModal({
  onAcceptAction,
  onCloseAction,
}: DisclaimerModalProps) {
  const [accepted, setAccepted] = useState(false);
  const router = useRouter();

  function handleAccept() {
    localStorage.setItem("deeptone_disclaimer", "true");
    onAcceptAction?.();
    router.push("/sign-in");
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-white [&_*]:text-white">
        
        {/* HEADER */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-700 px-6 py-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            Gebruikersovereenkomst & Privacy
          </h2>
          <button
            onClick={onCloseAction}
            className="p-2 rounded-lg hover:bg-slate-800 transition"
          >
            <X size={26} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="px-6 py-8 space-y-8 leading-relaxed">

          {/* 1 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold">1. Over DeepTone</h3>
            <p>
              DeepTone is een AI-gestuurde analysatool voor interpersoonlijke
              communicatie. Het is <b>GEEN</b> vervanging voor professioneel
              advies, coaching of therapie.
            </p>
            <div className="bg-red-500/20 border border-red-500 rounded-lg p-4">
              ⚠️ Bij crisis of gevaar: neem direct contact op met een professionele
              hulplijn.
            </div>
          </section>

          {/* 2 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold">2. Privacy & Gegevens</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Alle analyses zijn privé en alleen voor jou zichtbaar</li>
              <li>Geen opslag van persoonlijke data zonder toestemming</li>
              <li>Je kunt je account en data altijd verwijderen</li>
              <li>Wij verkopen jouw data nooit</li>
              <li>AI-verbetering alleen via expliciete opt-in</li>
            </ul>
          </section>

          {/* 3 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold">3. Intellectueel Eigendom</h3>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 space-y-3">
              <p className="font-semibold">DeepTone bezit:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Alle prompts, algoritmes en methodologie</li>
                <li>Het onderliggende analyse-framework</li>
                <li>Beschermde AI-structuren</li>
              </ul>
              <p className="font-semibold mt-3">Jij bezit:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>De tekst die jij invoert</li>
                <li>De gegenereerde output voor persoonlijk gebruik</li>
              </ul>
            </div>
          </section>

          {/* 4 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold">4. Aansprakelijkheid</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>DeepTone is “as-is” beschikbaar</li>
              <li>Beslissingen blijven jouw verantwoordelijkheid</li>
              <li>AI kan fouten maken</li>
              <li>Geen aansprakelijkheid boven betaald bedrag</li>
            </ul>
          </section>

          {/* 5 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold">5. Verboden Gebruik</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Manipulatie of misbruik van anderen</li>
              <li>Illegale of schadelijke activiteiten</li>
              <li>Discriminatie of haat</li>
              <li>Commerciële kopie van DeepTone-methodes</li>
            </ul>
          </section>

          {/* FOOTNOTE */}
          <div className="bg-blue-500/20 border border-blue-500 rounded-lg p-4 text-sm">
            <p><b>Datum:</b> {new Date().toLocaleDateString("nl-NL")}</p>
            <p><b>Recht:</b> Nederlands & EU-recht (AVG / GDPR)</p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="sticky bottom-0 bg-slate-900 border-t border-slate-700 px-6 py-5 space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="w-5 h-5 accent-blue-600"
            />
            <span className="font-semibold">
              Ik heb alles gelezen en ga akkoord
            </span>
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onCloseAction}
              className="flex-1 py-3 rounded-lg border border-slate-600 hover:bg-slate-800 transition"
            >
              Weigeren
            </button>
            <button
              onClick={handleAccept}
              disabled={!accepted}
              className="flex-1 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-bold disabled:opacity-50"
            >
              Accepteren & Inloggen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
