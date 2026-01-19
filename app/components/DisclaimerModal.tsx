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
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white border-2 border-slate-300 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* HEADER */}
        <div className="sticky top-0 bg-white border-b-2 border-slate-300 p-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-slate-900">
            Gebruikersovereenkomst
          </h2>
          <button
            onClick={onCloseAction}
            className="text-slate-600 hover:text-slate-900 transition p-2 hover:bg-slate-100 rounded-lg"
          >
            <X size={28} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-8 space-y-7 text-slate-700 text-base leading-relaxed">
          {/* SECTION 1 */}
          <section className="space-y-3">
            <h3 className="text-2xl font-bold text-slate-900">
              1. Over DeepTone
            </h3>
            <p className="text-slate-800 leading-relaxed text-lg">
              DeepTone is een AI-gestuurde analysatool voor interpersoonlijke communicatie. 
              Het is GEEN vervanging voor professioneel advies, coaching of therapie.
            </p>
            <div className="bg-red-50 border-2 border-red-400 rounded-lg p-4">
              <p className="text-red-700 font-bold text-base">
                ⚠️ Voor crisistoepassing: neem contact op met een professionele helpline.
              </p>
            </div>
          </section>

          {/* SECTION 2 */}
          <section className="space-y-3">
            <h3 className="text-2xl font-bold text-slate-900">
              2. Privacybeleid & Gegevens
            </h3>
            <ul className="space-y-3 list-disc list-inside text-slate-800 pl-3 text-lg">
              <li>Alle analyses zijn versleuteld en alleen voor jou zichtbaar</li>
              <li>We slaan GEEN persoonlijke gegevens op zonder toestemming</li>
              <li>Je kunt je account en alle data op elk moment verwijderen</li>
              <li>We verkopen je data NIET aan derden</li>
              <li>Analyses worden gebruikt ALLEEN voor AI-verbetering (opt-in)</li>
            </ul>
          </section>

          {/* SECTION 3 */}
          <section className="space-y-3">
            <h3 className="text-2xl font-bold text-slate-900">
              3. Intellectueel Eigendom & Copyrights
            </h3>
            <div className="bg-slate-50 rounded-lg p-5 space-y-4 border-2 border-slate-300">
              <div>
                <p className="text-slate-900 font-bold text-lg mb-3">DeepTone's Eigendom:</p>
                <ul className="space-y-2 list-disc list-inside text-slate-800 text-base pl-3">
                  <li>Alle algoritmen, prompts, methodologieën en AI-modellen zijn eigendom van DeepTone</li>
                  <li>Het framework is gereserveerd en beschermd</li>
                  <li>GEEN kopiëren, nabootsen of commercieel hergebruiken</li>
                  <li>GEEN reverse-engineering van prompts</li>
                </ul>
              </div>
              <div>
                <p className="text-slate-900 font-bold text-lg mb-3">Jouw Eigendom:</p>
                <ul className="space-y-2 list-disc list-inside text-slate-800 text-base pl-3">
                  <li>De teksten die JIJ invoert zijn van jou</li>
                  <li>Je bent verantwoordelijk voor wat je deelt</li>
                  <li>Je mag je analyses delen, maar niet DeepTone's methode commercieel gebruiken</li>
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 4 */}
          <section className="space-y-3">
            <h3 className="text-2xl font-bold text-slate-900">
              4. Wettelijke Bescherming
            </h3>
            <p className="text-slate-800 text-base">
              Deze overeenkomst wordt beschermd onder Nederlands recht. Inbreuk kan leiden tot:
            </p>
            <ul className="space-y-2 list-disc list-inside text-slate-800 text-base pl-3">
              <li>Juridische vervolging</li>
              <li>Schadevergoeding</li>
              <li>Onmiddellijke accountopschorting</li>
            </ul>
          </section>

          {/* SECTION 5 */}
          <section className="space-y-3">
            <h3 className="text-2xl font-bold text-slate-900">
              5. Aansprakelijkheid
            </h3>
            <ul className="space-y-2 list-disc list-inside text-slate-800 text-base pl-3">
              <li>DeepTone is "as-is" beschikbaar. Geen garanties</li>
              <li>DeepTone kan NIET aansprakelijk worden gesteld voor jouw beslissingen</li>
              <li>De AI kan fouten maken. Gebruik je eigen oordeel</li>
              <li>Max schadeclaims: bedrag betaald voor account</li>
            </ul>
          </section>

          {/* SECTION 6 */}
          <section className="space-y-3">
            <h3 className="text-2xl font-bold text-slate-900">
              6. Verboden Activiteiten
            </h3>
            <ul className="space-y-2 list-disc list-inside text-slate-800 text-base pl-3">
              <li>Manipulatie of controlering van anderen</li>
              <li>Illegale activiteiten</li>
              <li>Discriminatie of haatspraak</li>
              <li>Misbruik van kwetsbaren</li>
              <li>Commerciële kopiering van DeepTone's methode</li>
            </ul>
          </section>

          {/* SECTION 7 */}
          <section className="space-y-3">
            <h3 className="text-2xl font-bold text-slate-900">
              7. Account & Beveiliging
            </h3>
            <ul className="space-y-2 list-disc list-inside text-slate-800 text-base pl-3">
              <li>Je bent verantwoordelijk voor je logingegevens</li>
              <li>Deel je wachtwoord niet</li>
              <li>DeepTone kan accounts opschorten bij schending</li>
            </ul>
          </section>

          {/* FINAL NOTICE */}
          <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-5">
            <p className="text-sm text-slate-700">
              <strong className="text-slate-900">Datum:</strong> {new Date().toLocaleDateString("nl-NL")}
            </p>
            <p className="text-sm text-slate-700 mt-2">
              <strong className="text-slate-900">Juridische basis:</strong> Nederlands en EU recht (GDPR, Copyright)
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="sticky bottom-0 bg-white border-t-2 border-slate-300 p-6 space-y-4">
          <label className="flex items-center gap-4 cursor-pointer group">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="w-6 h-6 rounded bg-slate-50 border-2 border-slate-400 cursor-pointer accent-blue-600 hover:bg-slate-100 transition"
            />
            <span className="text-base text-slate-800 font-semibold group-hover:text-slate-900 transition">
              Ik heb de gebruikersovereenkomst gelezen en ga akkoord
            </span>
          </label>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onCloseAction}
              className="flex-1 px-6 py-4 rounded-lg border-2 border-slate-400 hover:bg-slate-100 font-bold text-slate-900 transition duration-200 text-base"
            >
              Weigeren
            </button>
            <button
              onClick={handleAccept}
              disabled={!accepted}
              className="flex-1 px-6 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 shadow-lg text-base"
            >
              Accepteren & Inloggen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}