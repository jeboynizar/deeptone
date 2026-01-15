"use client";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";


export default function StrategieTool() {
  return (
    <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6">
      <h1 className="text-2xl font-semibold mb-2">Strategie & Advies</h1>
      <p className="text-slate-400 text-sm mb-4">
        Krijg concreet advies over wat je nu het beste kunt doen.
      </p>

      <textarea
        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm mb-4"
        placeholder="Beschrijf de situatie…"
      />

      <button className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg font-semibold">
        Geef Strategie
      </button>
    </div>
  );
}
