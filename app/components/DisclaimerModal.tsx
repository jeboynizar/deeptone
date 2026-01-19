"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

type DisclaimerModalProps = {
  onAcceptAction: () => void;
  onCloseAction: () => void;
};

export default function DisclaimerModal({
  onAcceptAction,
  onCloseAction,
}: DisclaimerModalProps) {
  const [accepted, setAccepted] = useState(false);
  const router = useRouter();

  const handleAccept = () => {
    localStorage.setItem("deeptone_disclaimer", "true");
    router.push("/sign-in");
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* HEADER */}
        <div className="sticky top-0 bg-slate-800/95 backdrop-blur-sm border-b border-slate-700 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Gebruikersovereenkomst
          </h2>
          <button
            onClick={onCloseAction}
            className="text-slate-400 hover:text-white transition p-1 hover:bg-slate-700 rounded"
          >
            <X size={24} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-8 space-y-6 text-slate-200 text-sm leading-relaxed">
          {/* SECTION 1 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-white">
              1. Over DeepTone
            </h3>
            <p className="text-slate-100 leading-relaxed">
              DeepTone is een AI-gestuurde analysatool voor interpersoonlijke communicatie. 
              Het is GEEN vervanging voor professioneel advies, coaching of therapie.
            </p>
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
              <p className="text-red-300 font-semibold text-xs">
                ⚠️ Voor crisistoepassing: neem contact op met een professionele helpline.
              </p>
            </div>
          </section>

          {/* SECTION 2 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-white">
              2. Privacybeleid & Gegevens
            </h3>
            <ul className="space-y-2 list-disc list-inside text-slate-100 pl-2">
              <li>Alle analyses zijn versleuteld en alleen voor jou zichtbaar</li>
              <li>We slaan GEEN persoonlijke gegevens op zonder toestemming</li>
              <li>Je kunt je account en alle data op elk moment verwijderen</li>
              <li>We verkopen je data NIET aan derden</li>
              <li>Analyses worden gebruikt ALLEEN voor AI-verbetering (opt-in)</li>
            </ul>
          </section>

          {/* SECTION 3 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-white">
              3. Intellectueel Eigendom & Copyrights
            </h3>
            <div className="bg-slate-700/30 rounded-lg p-4 space-y-3">
              <div>
                <p className="text-white font-bold text-sm mb-2">DeepTone's Eigendom:</p>
                <ul className="space-y-1 list-disc list-inside text-slate-100 text-sm pl-2">
                  <li>Alle algoritmen, prompts, methodologieën en AI-modellen zijn eigendom van DeepTone</li>
                  <li>Het framework is gereserveerd en beschermd</li>
                  <li>GEEN kopiëren, nabootsen of commercieel hergebruiken</li>
                  <li>GEEN reverse-engineering van prompts</li>
                </ul>
              </div>
              <div>
                <p className="text-white font-bold text-sm mb-2">Jouw Eigendom:</p>
                <ul className="space-y-1 list-disc list-inside text-slate-100 text-sm pl-2">
                  <li>De teksten die JIJ invoert zijn van jou</li>
                  <li>Je bent verantwoordelijk voor wat je deelt</li>
                  <li>Je mag je analyses delen, maar niet DeepTone's methode commercieel gebruiken</li>
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 4 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-white">
              4. Wettelijke Bescherming
            </h3>
            <p className="text-slate-100 text-sm">
              Deze overeenkomst wordt beschermd onder Nederlands recht. Inbreuk kan leiden tot:
            </p>
            <ul className="space-y-1 list-disc list-inside text-slate-100 text-sm pl-2">
              <li>Juridische vervolging</li>
              <li>Schadevergoeding</li>
              <li>Onmiddellijke accountopschorting</li>
            </ul>
          </section>

          {/* SECTION 5 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-white">
              5. Aansprakelijkheid
            </h3>
            <ul className="space-y-1 list-disc list-inside text-slate-100 text-sm pl-2">
              <li>DeepTone is "as-is" beschikbaar. Geen garanties</li>
              <li>DeepTone kan NIET aansprakelijk worden gesteld voor jouw beslissingen</li>
              <li>De AI kan fouten maken. Gebruik je eigen oordeel</li>
              <li>Max schadeclaims: bedrag betaald voor account</li>
            </ul>
          </section>

          {/* SECTION 6 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-white">
              6. Verboden Activiteiten
            </h3>
            <ul className="space-y-1 list-disc list-inside text-slate-100 text-sm pl-2">
              <li>Manipulatie of controlering van anderen</li>
              <li>Illegale activiteiten</li>
              <li>Discriminatie of haatspraak</li>
              <li>Misbruik van kwetsbaren</li>
              <li>Commerciële kopiering van DeepTone's methode</li>
            </ul>
          </section>

          {/* SECTION 7 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-white">
              7. Account & Beveiliging
            </h3>
            <ul className="space-y-1 list-disc list-inside text-slate-100 text-sm pl-2">
              <li>Je bent verantwoordelijk voor je logingegevens</li>
              <li>Deel je wachtwoord niet</li>
              <li>DeepTone kan accounts opschorten bij schending</li>
            </ul>
          </section>

          {/* FINAL NOTICE */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mt-6">
            <p className="text-xs text-slate-300">
              <strong>Datum:</strong> {new Date().toLocaleDateString("nl-NL")}
            </p>
            <p className="text-xs text-slate-300 mt-2">
              <strong>Juridische basis:</strong> Nederlands en EU recht (GDPR, Copyright)
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="sticky bottom-0 bg-slate-800/95 backdrop-blur-sm border-t border-slate-700 p-6 space-y-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="w-5 h-5 rounded bg-slate-700 border border-slate-600 cursor-pointer accent-blue-600 hover:bg-slate-600 transition"
            />
            <span className="text-sm text-slate-200 font-medium group-hover:text-white transition">
              Ik heb de gebruikersovereenkomst gelezen en ga akkoord
            </span>
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onCloseAction}
              className="flex-1 px-4 py-3 rounded-lg border border-slate-600 hover:bg-slate-700/50 font-semibold text-white transition duration-200"
            >
              Weigeren
            </button>
            <button
              onClick={handleAccept}
              disabled={!accepted}
              className="flex-1 px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 shadow-lg hover:shadow-blue-600/50"
            >
              Accepteren & Inloggen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}