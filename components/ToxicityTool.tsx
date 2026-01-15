"use client";

function normalizeTool(tool: string) {
  return tool.trim().toLowerCase();
}


export default function ToxicityTool() {
  return (
    <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-6">
      <h1 className="text-2xl font-semibold mb-2">Toxicity Analyse</h1>
      <p className="text-slate-400 text-sm mb-4">
        Ontdek manipulatie, gaslighting en toxic gedrag.
      </p>

      <textarea
        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm mb-4"
        placeholder="Plak het gesprek…"
      />

      <button className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold">
        Analyseer Toxicity
      </button>
    </div>
  );
}
