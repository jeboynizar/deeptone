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
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* HEADER */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-800 p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            Gebruikersovereenkomst & Privacyverklaring
          </h2>
          <button
            onClick={onCloseAction}
            className="text-slate-400 hover:text-slate-200 transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-6 text-slate-300 text-sm leading-relaxed">
          {/* SECTION 1 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              1. Over DeepTone
            </h3>
            <p>
              DeepTone is een AI-gestuurde analysatool voor interpersoonlijke communicatie. 
              Het is GEEN vervanging voor professioneel advies, coaching of therapie.
            </p>
            <p className="text-red-400 font-semibold">
              ⚠️ Voor crisistoepassing: neem contact op met een professionele helpline.
            </p>
          </section>

          {/* SECTION 2 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              2. Privacybeleid & Gegevens
            </h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Alle analyses zijn versleuteld en alleen voor jou zichtbaar</li>
              <li>We slaan GEEN persoonlijke gegevens op zonder toestemming</li>
              <li>Je kunt je account en alle data op elk moment verwijderen</li>
              <li>We verkopen je data NIET aan derden</li>
              <li>Analyses worden gebruikt ALLEEN voor AI-verbetering (opt-in)</li>
            </ul>
          </section>

          {/* SECTION 3 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              3. Intellectueel Eigendom & Copyrights
            </h3>
            <p>
              <strong>DeepTone's Eigendom:</strong>
            </p>
            <ul className="space-y-2 list-disc list-inside ml-2">
              <li>
                Alle algoritmen, prompts, methodologieën en AI-modellen zijn 
                eigendom van DeepTone
              </li>
              <li>
                Het onderliggende framework voor analyse is gereserveerd en beschermd
              </li>
              <li>
                Je mag DeepTone's methodologie NIET kopiëren, nabootsen of commercieel hergebruiken
              </li>
              <li>
                Niet toegestaan: reverse-engineering van prompts, systeemdocumentatie 
                of AI-instructies
              </li>
            </ul>

            <p className="pt-3">
              <strong>Jouw Eigendom:</strong>
            </p>
            <ul className="space-y-2 list-disc list-inside ml-2">
              <li>
                De teksten die JIJ invoert zijn van jou
              </li>
              <li>
                Je bent verantwoordelijk voor wat je deelt (geen privégegevens van anderen)
              </li>
              <li>
                Je mag je eigen analyses privé houden of delen, maar niet 
                DeepTone's methode commercieel gebruiken
              </li>
            </ul>
          </section>

          {/* SECTION 4 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              4. Wettelijke Bescherming
            </h3>
            <p>
              Deze overeenkomst wordt beschermd onder Nederlands recht en internationale 
              auteursrechtwetten. Inbreuk op intellectueel eigendom kan leiden tot:
            </p>
            <ul className="space-y-2 list-disc list-inside ml-2">
              <li>Juridische vervolging</li>
              <li>Schadevergoeding</li>
              <li>Onmiddellijke accountopschorting</li>
            </ul>
          </section>

          {/* SECTION 5 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              5. Aansprakelijkheid
            </h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>
                DeepTone is "as-is" beschikbaar. Geen garanties over nauwkeurigheid
              </li>
              <li>
                DeepTone kan NIET aansprakelijk worden gesteld voor beslissingen 
                die je neemt op basis van analyses
              </li>
              <li>
                De AI kan fouten maken. Gebruik je eigen oordeel altijd
              </li>
              <li>
                Voor schadeclaims: maximale aansprakelijkheid is bedrag betaald voor account
              </li>
            </ul>
          </section>

          {/* SECTION 6 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              6. Verboden Activiteiten
            </h3>
            <p>Je mag DeepTone NIET gebruiken voor:</p>
            <ul className="space-y-2 list-disc list-inside ml-2">
              <li>Manipulatie of controlering van anderen</li>
              <li>Illegale activiteiten</li>
              <li>Discriminatie of haatspraak</li>
              <li>Misbruik van kwetsbaren</li>
              <li>
                Commerciële kopiering van DeepTone's methodologie 
                (eigen apps, services, prompts verkopen met dezelfde methode)
              </li>
              <li>
                Openbare beschrijving of marketing van DeepTone's AI-instructies
              </li>
            </ul>
          </section>

          {/* SECTION 7 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              7. Account & Beveiliging
            </h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Je bent verantwoordelijk voor je logingegevens</li>
              <li>
                Deel je wachtwoord niet. DeepTone vraagt dit nooit
              </li>
              <li>
                Beperk je account indien je verdachte activiteit ziet
              </li>
              <li>
                DeepTone kan accounts opschorten bij schending van deze overeenkomst
              </li>
            </ul>
          </section>

          {/* SECTION 8 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              8. Wijzigingen
            </h3>
            <p>
              DeepTone kan deze overeenkomst aanpassen. Je krijgt 30 dagen voorafkondinging 
              via email. Voortgezet gebruik betekent acceptatie.
            </p>
          </section>

          {/* SECTION 9 */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-slate-100">
              9. Contact & Vragen
            </h3>
            <p>
              Voor vragen over privacy of deze overeenkomst:{" "}
              <a
                href="mailto:support@deeptone.app"
                className="text-blue-400 hover:text-blue-300 underline"
              >
                support@deeptone.app
              </a>
            </p>
          </section>

          {/* FINAL NOTICE */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 mt-6">
            <p className="text-xs text-slate-400">
              <strong>Datum:</strong> {new Date().toLocaleDateString("nl-NL")}
            </p>
            <p className="text-xs text-slate-400 mt-2">
              <strong>Juridische basis:</strong> Nederlands en EU recht (GDPR, Copyright)
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="sticky bottom-0 bg-slate-900 border-t border-slate-800 p-6 space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="w-5 h-5 rounded bg-slate-800 border border-slate-600 cursor-pointer"
            />
            <span className="text-sm">
              Ik heb de gebruikersovereenkomst gelezen en ga akkoord
            </span>
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onCloseAction}
              className="flex-1 px-4 py-3 rounded-lg border border-slate-700 hover:bg-slate-800 font-semibold transition"
            >
              Weigeren
            </button>
            <button
              onClick={handleAccept}
              disabled={!accepted}
              className="flex-1 px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Accepteren & Inloggen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}