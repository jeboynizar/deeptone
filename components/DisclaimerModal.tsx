"use client";

export default function DisclaimerModal({
  onAcceptAction,
  onCloseAction,
}: {
  onAcceptAction: () => void;
  onCloseAction: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full">
        <h2 className="text-lg font-semibold mb-4">
          Disclaimer
        </h2>

        <p className="text-slate-400 text-sm mb-6">
          DeepTone geeft analyse en advies op basis van AI.
          Dit is geen professioneel of juridisch advies.
          Door verder te gaan ga je hiermee akkoord.
        </p>

        <button
          onClick={onAcceptAction}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold mb-2"
        >
          Ik begrijp dit
        </button>

        <button
          onClick={onCloseAction}
          className="w-full text-xs text-slate-500 hover:text-slate-300"
        >
          Sluiten
        </button>
      </div>
    </div>
  );
}
