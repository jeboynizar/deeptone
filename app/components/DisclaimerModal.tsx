"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

type DisclaimerModalProps = {
  onCloseAction: () => void;
};

export default function DisclaimerModal({ onCloseAction }: DisclaimerModalProps) {
  const [accepted, setAccepted] = useState(false);
  const router = useRouter();

  function handleAccept() {
    localStorage.setItem("deeptone_disclaimer", "true");
    router.push("/sign-in");
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl text-white">

        {/* HEADER */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Gebruikersovereenkomst & Privacyverklaring
          </h2>
          <button
            onClick={onCloseAction}
            className="p-2 rounded-lg hover:bg-slate-800"
          >
            <X size={26} className="text-white" />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-8 space-y-8 text-white">

          {/* 1 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold text-white">1. Over DeepTone</h3>
            <p className="text-white">
              DeepTone is een AI-gestuurde analysatool voor interpersoonlijke
              communicatie. Het is GEEN vervanging voor professioneel advies,
              coaching of therapie.
            </p>
            <div className="border border-red-500 bg-red-500/20 rounded-lg p-4 text-white font-semibold">
              ⚠️ Voor crisistoepassing: neem contact op met een professionele helpline.
            </div>
          </section>

          {/* 2 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold text-white">
              2. Privacybeleid & Gegevens
            </h3>
            <ul className="list-disc list-inside space-y-2 text-white">
              <li>Alle analyses zijn versleuteld en alleen voor jou zichtbaar</li>
              <li>We slaan GEEN persoonlijke gegevens op zonder toestemming</li>
              <li>Je kunt je account en alle data op elk moment verwijderen</li>
              <li>We verkopen je data NIET aan derden</li>
              <li>Gebruik voor AI-verbetering is ALLEEN opt-in</li>
            </ul>
          </section>

          {/* 3 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold text-white">
              3. Intellectueel Eigendom & Copyright
            </h3>
            <ul className="list-disc list-inside space-y-2 text-white">
              <li>Alle algoritmen, prompts en methodologieën zijn eigendom van DeepTone</li>
              <li>Het analyse-framework is beschermd</li>
              <li>Kopiëren of commercieel hergebruik is verboden</li>
              <li>Reverse-engineering van prompts is niet toegestaan</li>
            </ul>
          </section>

          {/* 4 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold text-white">4. Aansprakelijkheid</h3>
            <ul className="list-disc list-inside space-y-2 text-white">
              <li>DeepTone wordt geleverd “as-is”</li>
              <li>De gebruiker blijft verantwoordelijk voor eigen beslissingen</li>
              <li>AI-output kan onjuist zijn</li>
              <li>Maximale aansprakelijkheid is beperkt tot betaalde bedragen</li>
            </ul>
          </section>

          {/* 5 */}
          <section className="space-y-3">
            <h3 className="text-xl font-bold text-white">5. Verboden Gebruik</h3>
            <ul className="list-disc list-inside space-y-2 text-white">
              <li>Manipulatie of misleiding van anderen</li>
              <li>Illegale activiteiten</li>
              <li>Haat, discriminatie of misbruik</li>
              <li>Commerciële kopie van DeepTone-methodes</li>
            </ul>
          </section>

          {/* FOOTER INFO */}
          <div className="border border-slate-700 rounded-lg p-4 text-sm text-white">
            Datum: {new Date().toLocaleDateString("nl-NL")} <br />
            Juridisch kader: Nederlands & EU-recht (AVG/GDPR)
          </div>
        </div>

        {/* ACTIONS */}
        <div className="sticky bottom-0 bg-slate-900 border-t border-slate-700 p-6 space-y-4 text-white">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="w-5 h-5 accent-blue-600"
            />
            <span className="text-white font-semibold">
              Ik heb de gebruikersovereenkomst gelezen en ga akkoord
            </span>
          </label>

          <div className="flex gap-4">
            <button
              onClick={onCloseAction}
              className="flex-1 py-3 rounded-lg border border-slate-600 text-white hover:bg-slate-800"
            >
              Weigeren
            </button>
            <button
              onClick={handleAccept}
              disabled={!accepted}
              className="flex-1 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold disabled:opacity-50"
            >
              Accepteren & Inloggen
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
