"use client";

import { useState } from "react";

export default function InfoHelp({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-6 h-6 flex items-center justify-center rounded-full 
                   bg-slate-800 text-slate-300 text-sm font-bold hover:bg-slate-700"
        aria-label="Uitleg"
      >
        ?
      </button>

      {open && (
        <div className="absolute z-20 top-8 right-0 w-72 bg-slate-900 border 
                        border-slate-700 rounded-xl p-4 text-xs text-slate-200 shadow-xl">
          {children}
        </div>
      )}
    </div>
  );
}
