"use client";

import { useState } from "react";
import InfoHelp from "@/components/InfoHelp";

export default function InfoHelpFloating({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* FLOATING ? BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="
          fixed bottom-24 right-4 z-40
          w-11 h-11 rounded-full
          bg-slate-800 hover:bg-slate-700
          text-white text-lg font-bold
          shadow-lg
        "
        aria-label="Help"
      >
        ?
      </button>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end lg:items-center justify-center">
          <div className="
            bg-slate-950 border border-slate-800
            rounded-t-2xl lg:rounded-2xl
            p-6 w-full lg:w-[420px]
            max-h-[85vh] overflow-y-auto
          ">
            {children}

            <button
              onClick={() => setOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 font-semibold"
            >
              Sluiten
            </button>
          </div>
        </div>
      )}
    </>
  );
}
