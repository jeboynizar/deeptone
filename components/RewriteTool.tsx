"use client";
 function normalizeTool(tool: string) {
  return tool.trim().toLowerCase();
}

export default function RewriteTool() {
  return (
    <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6">
      <h1 className="text-2xl font-semibold mb-2">Rewrite</h1>
      <p className="text-slate-400 text-sm mb-4">
        Plak je tekst en laat DeepTone ’m herschrijven (flirterig, chill, assertief, etc.).
      </p>

      <textarea
        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm mb-4"
        placeholder="Plak hier je tekst…"
        rows={8}
      />

      <div className="flex flex-col sm:flex-row gap-2">
        <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-semibold">
          Herschrijf
        </button>
        <button className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg font-semibold">
          Maak korter
        </button>
      </div>
    </div>
  );
}

