"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useRef } from "react";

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

  function scrollToTools() {
    toolsRef.current?.scrollIntoView({ behavior: "smooth" });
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
        Tot 28 februari 2026 is DeepTone gratis te gebruiken. / DeepTone is free to use until 28 February 2026.
      </div>

      {/* INTRO / UITLEG */}
      <section className="pt-44 pb-32 px-6 text-center max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold leading-tight"
        >
          DeepTone leest wat woorden <span className="text-blue-400">doen</span>.
          <br />
          DeepTone reads what words <span className="text-blue-400">do</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-xl text-slate-300 leading-relaxed"
        >
          Plak je chat of bericht. Je krijgt één duidelijke adviesregel en stuurklare antwoorden
          voor situaties als flirten, grenzen stellen of toon aanpassen.
          <br />
          Paste your chat. You get one clear advice line plus send-ready replies for flirting, boundaries, or tone fixes.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 text-slate-400"
        >
          Eigenaar: Xerova. DeepTone draait zonder marketingpraat, alleen heldere output.
          <br />
          Owner: Xerova. No fluff, just clear output.
        </motion.p>

        {/* SCROLL PIJL */}
        <button
          onClick={scrollToTools}
          className="mt-16 text-3xl text-slate-500 animate-bounce hover:text-white transition"
          aria-label="Scroll naar functies"
        >
          ↓
        </button>
      </section>

      {/* FUNCTIES */}
      <section ref={toolsRef} className="px-6 pb-32">
        <div className="max-w-4xl mx-auto text-center mb-12 space-y-3">
          <h2 className="text-3xl font-extrabold">Wat krijg je? / What you get</h2>
          <p className="text-slate-300">
            Eén adviesregel + direct stuurklare antwoorden, per perspectief (analyzer, flirt, rewrite, tone,
            strategie, timeline, toxicity). Kies een tool en werk vanuit dezelfde input verder.
            <br />
            One advice line + send-ready replies, per perspective. Pick a tool and continue with the same input.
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
                  {p.description}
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
          Klaar om te kijken wat er écht speelt?
          <br />
          Ready to see what’s really happening?
        </motion.h2>

        <button
          onClick={() => router.push("/analyze")}
          className="mt-10 px-10 py-4 rounded-full bg-yellow-300 text-black font-semibold text-lg hover:bg-yellow-200 transition"
        >
          Start analyse
        </button>
      </section>

      {/* TRUST */}
      <section className="pb-40 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-lg font-semibold mb-2">Wie / Who</h3>
            <p className="text-slate-300">DeepTone wordt gemaakt en beheerd door Xerova. / Built and run by Xerova.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-lg font-semibold mb-2">Hoe / How</h3>
            <p className="text-slate-300">Je tekst gaat naar onze API voor analyse. Dashboard-opslag blijft lokaal in je browser. / Your text goes to our API for analysis. Dashboard storage stays in your browser.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-lg font-semibold mb-2">Data</h3>
            <p className="text-slate-300">Geen marketingtracers. We loggen je inhoud niet in een publieke feed; gebruik geen gevoelige info. / No marketing trackers; we don’t log your content to a public feed. Avoid sensitive data.</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-6 text-center">
          <a
            href="mailto:deeptone@xerova.info"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500"
          >
            Contact: deeptone@xerova.info
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pb-12 text-center text-slate-500 text-sm">
        DeepTone door Xerova — analyseert taal, geen mensen. Blijf voorzichtig met gevoelige data.
      </footer>
    </main>
  );
}