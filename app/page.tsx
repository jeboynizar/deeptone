"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const personas = [
  {
    key: "tone",
    title: "TONE",
    role: "De Spiegel",
    description:
      "Wil je overkomen als een echte zakenman — of als iemand die iets probeert te zijn?",
    href: "/tone",
    image: "/personas/tone.png",
    accent: "text-violet-400",
  },
  {
    key: "toxic",
    title: "TOXICITY",
    role: "De Beschermer",
    description: "Herkent schadelijke patronen voordat ze schade doen.",
    href: "/toxicity",
    image: "/personas/toxic.png",
    accent: "text-red-400",
  },
  {
    key: "strategie",
    title: "STRATEGIE",
    role: "De Denker",
    description: "Ziet machtsverschuivingen en verborgen zetten.",
    href: "/strategie",
    image: "/personas/strategie.png",
    accent: "text-emerald-400",
  },
  {
    key: "rewrite",
    title: "REWRITE",
    role: "De Verfijner",
    description: "Maakt taal helder zonder je intentie te verliezen.",
    href: "/rewrite",
    image: "/personas/rewrite.png",
    accent: "text-blue-400",
  },
  {
    key: "flirt",
    title: "FLIRT",
    role: "De Speelse Spiegel",
    description: "Laat zien hoe je écht overkomt.",
    href: "/flirt",
    image: "/personas/flirt.png",
    accent: "text-pink-400",
  },
  {
    key: "chronolist",
    title: "TIMELINE",
    role: "De Chronist",
    description: "Brengt verloop en herhaling in beeld.",
    href: "/timeline",
    image: "/personas/chronolist.png",
    accent: "text-slate-200",
  },
];

export default function HomeClient() {
  const router = useRouter();
  const toolsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const [showExample, setShowExample] = useState(true);

  function handleDemoRun() {
    setShowExample(true);
    try {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("deeptone_input", "them: Oké, is goed.\nme: ?");
      }
    } catch (e) {
      // ignore storage issues
    }
    router.push("/analyze");
  }

  function scrollToTools() {
    toolsRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function scrollToInput() {
    inputRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-blue-950 via-black to-black" />

      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <span className="font-bold text-lg">
            Deep<span className="text-blue-500">Tone</span>
          </span>
          <button
            onClick={() => router.push("/sign-in")}
            className="text-sm text-slate-300 hover:text-white"
          >
            Inloggen
          </button>
        </div>
      </header>

      {/* FREE PERIOD NOTICE */}
      <div className="mt-16 w-full bg-emerald-600/15 border-b border-emerald-500/30 text-emerald-100 text-center py-2 px-4">
        DeepTone is gratis tot en met 28 februari 2026.
      </div>

      {/* INTRO / UITLEG */}
      <section className="pt-44 pb-20 px-6 text-center max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold leading-tight"
        >
          Plak een bericht, zie de verborgen toon, intentie en strategie.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-xl text-slate-300 leading-relaxed"
        >
          DeepTone analyseert de verborgen intentie en emotionele toon in tekst. Je krijgt één duidelijke adviesregel en drie stuurklare antwoorden.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 text-slate-400"
        >
          We tonen emotionele toon, psychologische strategie en wat de ander probeert te bereiken.
        </motion.p>

        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            onClick={scrollToInput}
            className="px-8 py-3 rounded-full bg-yellow-300 text-black font-semibold text-lg hover:bg-yellow-200 transition"
          >
            Plak tekst en analyseer
          </button>
          <p className="text-slate-500 text-sm">AI-gebaseerd. Tekst wordt niet opgeslagen. Eigenaar: Xerova.</p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-slate-200">
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">Stap: plak je tekst</span>
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">Uitkomst: advies + 3 antwoorden</span>
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">Snel: ~5 seconden</span>
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">AI; tekst wordt niet opgeslagen</span>
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">We kijken naar waarom, niet alleen wat</span>
        </div>

        {/* SCROLL PIJL */}
        <button
          onClick={scrollToTools}
          className="mt-10 text-3xl text-slate-500 animate-bounce hover:text-white transition"
          aria-label="Scroll naar functies"
        >
          ↓
        </button>
      </section>

      {/* DEMO INPUT + SAMPLE */}
      <section ref={inputRef} className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-wide text-slate-400 mb-2">Demo</p>
            <h3 className="text-2xl font-bold mb-4">Plak tekst (of gebruik het voorbeeld)</h3>
            <textarea
              className="w-full h-48 bg-black/40 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              defaultValue={`them: Oké, is goed.
              me: ?`}
              readOnly
            />
              <p className="text-slate-500 text-sm mt-3">Echte input stuur je via de tools. Dit voorbeeld laat zien wat je krijgt.</p>
            <button
              onClick={handleDemoRun}
              className="mt-4 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold"
            >
              Draai voorbeeld
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4">
            <p className="text-sm uppercase tracking-wide text-slate-400">Voorbeeld output</p>
            {!showExample ? (
              <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-6 text-slate-500 text-sm text-center">
                Klik op "Draai voorbeeld" om het vaste demo-resultaat te zien.
              </div>
            ) : (
              <>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <p className="text-xs uppercase text-blue-300 font-semibold mb-1">Advies</p>
                  <p className="text-white">Vraag kort door en zet de bal bij hen.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Toon</p>
                    <p className="text-white">Passief, afstandelijk, ontwijkend.</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Strategie</p>
                    <p className="text-white">Uitstellen of afkappen zonder zich te committeren.</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Intentie</p>
                    <p className="text-white">Afstand houden, geen verantwoordelijkheid pakken.</p>
                  </div>
                </div>

                <div className="rounded-xl border border-blue-600/50 bg-blue-600/10 p-4">
                  <p className="text-xs uppercase text-blue-300 font-semibold mb-1">Stuurklaar antwoord</p>
                  <p className="text-white text-lg">Helder. Wat heb je nu concreet van mij nodig?</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FUNCTIES */}
      <section ref={toolsRef} className="px-6 pb-32">
        <div className="max-w-4xl mx-auto text-center mb-12 space-y-3">
          <h2 className="text-3xl font-extrabold">Wat je krijgt</h2>
          <p className="text-slate-300">
            Eén adviesregel en stuurklare antwoorden per perspectief (analyze, flirt, rewrite, tone,
            strategie, timeline, toxicity). Kies een tool en ga verder met dezelfde input.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {personas.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.15, y: -18 }}
              className="relative cursor-pointer rounded-2xl overflow-hidden border border-slate-700"
              onClick={() => router.push(p.href)}
            >
              {/* IMAGE */}
              <motion.div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${p.image})` }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />

              {/* CONTENT */}
              <div className="relative z-10 p-8 min-h-[260px] flex flex-col justify-end">
                <p className="text-xs tracking-widest text-slate-400 mb-1">
                  {p.title}
                </p>
                <p className={`text-lg font-semibold ${p.accent}`}>
                  {p.role}
                </p>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {p.key === "tone" && "Hoe jouw bericht overkomt (toon, warmte, scherpte)."}
                  {p.key === "toxic" && "Herken schadelijke patronen en krijg één begrenzend antwoord."}
                  {p.key === "strategie" && "Zie de verborgen intenties en wat de ander probeert te bereiken."}
                  {p.key === "rewrite" && "Maak je boodschap sterker zonder je intent te verliezen."}
                  {p.key === "flirt" && "Verhoog aantrekkingskracht met menselijke, stuurklare antwoorden."}
                  {p.key === "chronolist" && "Zie patronen over tijd en wat er waarschijnlijk volgt."}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* START ANALYSE */}
      <section className="pb-24 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold"
        >
          Klaar om te zien wat er écht gebeurt?
        </motion.h2>

        <button
          onClick={() => router.push("/analyze")}
          className="mt-10 px-10 py-4 rounded-full bg-yellow-300 text-black font-semibold text-lg hover:bg-yellow-200 transition"
        >
          Start analyse
        </button>
      </section>

      {/* USE CASES */}
      <section className="pb-16 px-6">
        <div className="max-w-5xl mx-auto rounded-2xl border border-slate-800 bg-slate-950 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-lg font-semibold text-white">Works for:</p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="px-4 py-2 rounded-full border border-slate-700 bg-slate-900 text-slate-200">Dating & vibe checks</span>
            <span className="px-4 py-2 rounded-full border border-slate-700 bg-slate-900 text-slate-200">Lastige werkchats</span>
            <span className="px-4 py-2 rounded-full border border-slate-700 bg-slate-900 text-slate-200">Conflicten & grenzen</span>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="pb-40 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-lg font-semibold mb-2">Wie</h3>
            <p className="text-slate-300">Gebouwd en beheerd door Xerova.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-lg font-semibold mb-2">Hoe</h3>
            <p className="text-slate-300">Je tekst gaat naar onze API voor analyse. Dashboard-opslag blijft in je browser.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-lg font-semibold mb-2">Data</h3>
            <p className="text-slate-300">Geen marketingtrackers; we loggen je inhoud niet in een publieke feed. Vermijd gevoelige data.</p>
          </div>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="pb-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-300">
          <div className="space-y-1">
            <p className="font-semibold text-white">DeepTone</p>
            <p>Owner: Xerova</p>
            <p>KVK: 99634546</p>
            <p>Contact: <a href="mailto:deeptone@xerova.info" className="text-slate-100 underline">deeptone@xerova.info</a></p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-white">Data</p>
            <p>Tekst gaat via onze API; dashboard-items blijven in je browser.</p>
            <p>Geen marketingtrackers; deel geen gevoelige data.</p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-white">Status</p>
            <p>Gratis tot en met 28 februari 2026.</p>
            <p>Gemaakt voor duidelijkheid: advies eerst, stuurklaar antwoord erna.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}