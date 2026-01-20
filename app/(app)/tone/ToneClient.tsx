"use client";

import { useState } from "react";
import { ArrowRight, Copy, Check } from "lucide-react";
import Link from "next/link";

export default function ToneClient() {
  const [text, setText] = useState("");
  const [customTone, setCustomTone] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  

  const handleTransform = async () => {
    if (!text.trim() || !customTone.trim()) {
      setError("Vul zowel tekst als tone in");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/tone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, customTone }),
      });

      const data = await response.json();

      if (!data.ok) {
        setError(data.error || "Er ging iets mis");
        return;
      }

      setResult(data.result);
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result.tone_version);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickTones = [
    "blij en enthousiast",
    "zakelijk en professioneel",
    "boos en stellig",
    "sarcatisch en grappig",
    "voorzichtig en empathisch",
    "formeel en respectvol",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <Link href="/dashboard" className="text-blue-400 hover:text-blue-300 text-sm font-semibold mb-4 inline-block">
            ← Terug
          </Link>
          <h1 className="text-4xl font-extrabold text-white mb-2">Tone Changer</h1>
          <p className="text-slate-300 text-lg">
            Verander je bericht in elke tone die je wilt
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT SECTION */}
          <div className="space-y-6">
            {/* TEXT INPUT */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="block text-white font-bold text-lg mb-3">
                Jouw Bericht
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Typ hier het bericht dat je wilt veranderen..."
                className="w-full h-32 bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 rounded-lg p-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition resize-none text-base"
              />
              <div className="text-slate-400 text-sm mt-2">
                {text.length} karakters
              </div>
            </div>

            {/* TONE INPUT */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="block text-white font-bold text-lg mb-3">
                Gewenste Tone
              </label>
              <input
                type="text"
                value={customTone}
                onChange={(e) => setCustomTone(e.target.value)}
                placeholder="Bv: blij en enthousiast, boos en stellig..."
                className="w-full bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 rounded-lg p-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition text-base"
              />
            </div>

            {/* QUICK TONES */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <label className="block text-white font-bold text-lg mb-4">
                Snelle Keuzes
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickTones.map((tone) => (
                  <button
                    key={tone}
                    onClick={() => setCustomTone(tone)}
                    className="bg-slate-700/50 hover:bg-slate-700 text-white font-semibold py-2 px-3 rounded-lg transition text-sm border border-slate-600 hover:border-slate-500"
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4">
                <p className="text-red-100 font-semibold text-base">{error}</p>
              </div>
            )}

            {/* TRANSFORM BUTTON */}
            <button
              onClick={handleTransform}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2 text-lg shadow-lg hover:shadow-blue-600/50"
            >
              {loading ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                  Bezig...
                </>
              ) : (
                <>
                  Transformeer
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>

          {/* OUTPUT SECTION */}
          <div>
            {result ? (
              <div className="space-y-4">
                {/* ORIGINAL */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <label className="block text-slate-300 font-bold text-sm mb-3 uppercase tracking-wider">
                    Origineel
                  </label>
                  <p className="text-white text-base leading-relaxed">
                    {result.original}
                  </p>
                </div>

                {/* TONE DESCRIPTION */}
                <div className="bg-blue-500/20 border border-blue-500 rounded-xl p-6">
                  <label className="block text-blue-100 font-bold text-sm mb-3 uppercase tracking-wider">
                    Tone
                  </label>
                  <p className="text-blue-50 text-base font-semibold">
                    {result.tone_description}
                  </p>
                </div>

                {/* TRANSFORMED */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                  <label className="block text-slate-300 font-bold text-sm mb-3 uppercase tracking-wider">
                    Getransformeerd
                  </label>
                  <p className="text-white text-base leading-relaxed mb-4">
                    {result.tone_version}
                  </p>
                  <button
                    onClick={handleCopy}
                    className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    {copied ? (
                      <>
                        <Check size={18} />
                        Gekopieerd!
                      </>
                    ) : (
                      <>
                        <Copy size={18} />
                        Kopieer Antwoord
                      </>
                    )}
                  </button>
                </div>

                {/* WHY IT WORKS */}
                <div className="bg-green-500/20 border border-green-500 rounded-xl p-6">
                  <label className="block text-green-100 font-bold text-sm mb-3 uppercase tracking-wider">
                    Waarom Dit Werkt
                  </label>
                  <p className="text-green-50 text-base">
                    {result.why_this_works}
                  </p>
                </div>

                {/* NEW TRANSFORM BUTTON */}
                <button
                  onClick={() => {
                    setText("");
                    setCustomTone("");
                    setResult(null);
                  }}
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-4 rounded-lg transition"
                >
                  Nieuw Bericht
                </button>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center bg-slate-800/30 border border-slate-700 rounded-xl p-6">
                <div className="text-center">
                  <p className="text-slate-400 text-lg">
                    Vul je bericht in en kies een tone
                  </p>
                  <p className="text-slate-500 text-sm mt-2">
                    Het resultaat verschijnt hier
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}