"use client";

import { useState } from "react";
import { ArrowRight, Copy, Check } from "lucide-react";
import Link from "next/link";

export default function RewriteClient() {
  const [text, setText] = useState("");
  const [intent, setIntent] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleRewrite = async () => {
    if (!text.trim() || !intent.trim()) {
      setError("Vul zowel het bericht als je intentie in");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, intent }),
      });

      const data = await res.json();
      if (!data.ok) {
        setError(data.error || "Er ging iets mis");
        return;
      }

      setResult(data.result);
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result.best_reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <Link href="/dashboard" className="text-purple-400 hover:text-purple-300 text-sm font-semibold mb-4 inline-block">
            ← Terug
          </Link>
          <h1 className="text-4xl font-extrabold text-white mb-2">Rewrite</h1>
          <p className="text-slate-300 text-lg">
            Reageer sterk, zonder spanning of uitleg
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="block text-white font-bold mb-2">
                Hun bericht
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Wat stuurde diegene?"
                className="w-full h-32 bg-slate-700/50 border border-slate-600 text-white rounded-lg p-4 resize-none"
              />
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="block text-white font-bold mb-2">
                Jouw intentie
              </label>
              <textarea
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                placeholder="Wat wil jij duidelijk maken?"
                className="w-full h-24 bg-slate-700/50 border border-slate-600 text-white rounded-lg p-4 resize-none"
              />
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-200">
                {error}
              </div>
            )}

            <button
              onClick={handleRewrite}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2"
            >
              {loading ? "Denkt…" : <>Maak antwoord <ArrowRight size={20} /></>}
            </button>
          </div>

          {/* OUTPUT */}
          <div>
            {result ? (
              <div className="space-y-4">
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <label className="block text-slate-300 font-bold mb-2">
                    Beste antwoord
                  </label>
                  <p className="text-white mb-4">{result.best_reply}</p>

                  <button
                    onClick={handleCopy}
                    className="w-full bg-slate-700 hover:bg-slate-600 rounded-lg py-3 flex justify-center gap-2"
                  >
                    {copied ? <Check /> : <Copy />}
                    {copied ? "Gekopieerd" : "Kopieer"}
                  </button>
                </div>

                <div className="bg-green-500/20 border border-green-500 rounded-xl p-6">
                  <label className="block text-green-100 font-bold mb-2">
                    Waarom dit werkt
                  </label>
                  <p className="text-green-50">
                    {result.why_this_works}
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center border border-slate-700 rounded-xl p-6 text-slate-400">
                Vul beide velden in om te starten
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
