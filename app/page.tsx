"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import { useRef } from "react";

/* ------------------------------------------------------------------ */
/* DATA */
/* ------------------------------------------------------------------ */

const personas = [
  {
    key: "tone",
    title: "TONE",
    role: "De Spiegel",
    question:
      "Kom je over als wie je denkt dat je bent?",
    description:
      "Wil je overkomen als een echte zakenman — of als iemand die iets probeert te zijn?",
    deep:
      "Tone laat zien hoe jouw woorden je status, zekerheid en geloofwaardigheid vormen. Wat mensen voelen vóórdat ze nadenken.",
    href: "/tone",
    accent: "text-violet-400",
    gradient: "from-violet-500/30 via-indigo-500/20 to-transparent",
    glow: "rgba(139,92,246,0.45)",
    visual: "🪞",
    size: "lg",
  },
  {
    key: "toxicity",
    title: "TOXICITY",
    role: "De Beschermer",
    question: "Is dit gezond — of schadelijk?",
    description:
      "Herkent manipulatie, schuldomdraaiing en emotionele druk.",
    deep:
      "Toxicity herkent patronen die je brein normaliseert maar die je langzaam ondermijnen.",
    href: "/toxicity",
    accent: "text-red-400",
    gradient: "from-red-500/30 via-rose-500/20 to-transparent",
    glow: "rgba(239,68,68,0.45)",
    visual: "🛡️",
  },
  {
    key: "strategie",
    title: "STRATEGIE",
    role: "De Denker",
    question: "Wie stuurt hier eigenlijk?",
    description:
      "Ziet machtsverschuivingen en verborgen zetten.",
    deep:
      "Strategie maakt zichtbaar wie leidt, wie volgt en wie denkt dat hij leidt.",
    href: "/strategie",
    accent: "text-emerald-400",
    gradient: "from-emerald-500/30 via-teal-500/20 to-transparent",
    glow: "rgba(16,185,129,0.45)",
    visual: "♟️",
  },
  {
    key: "rewrite",
    title: "REWRITE",
    role: "De Verfijner",
    question: "Zeg je wat je bedoelt?",
    description:
      "Maakt taal helder zonder je intentie te verliezen.",
    deep:
      "Rewrite herschrijft zonder je kracht weg te nemen. Helder ≠ zacht.",
    href: "/rewrite",
    accent: "text-blue-400",
    gradient: "from-blue-500/30 via-cyan-500/20 to-transparent",
    glow: "rgba(59,130,246,0.45)",
    visual: "✒️",
  },
  {
    key: "flirt",
    title: "FLIRT",
    role: "De Speelse Spiegel",
    question: "Hoe kom je écht over?",
    description:
      "Laat zien wat je uitstraalt — niet wat je bedoelt.",
    deep:
      "Flirt toont aantrekkingskracht, timing en onderliggende intentie.",
    href: "/flirt",
    accent: "text-pink-400",
    gradient: "from-pink-500/30 via-fuchsia-500/20 to-transparent",
    glow: "rgba(236,72,153,0.45)",
    visual: "◇",
  },
  {
    key: "timeline",
    title: "TIMELINE",
    role: "De Chronist",
    question: "Is dit een patroon?",
    description:
      "Brengt verloop en herhaling in beeld.",
    deep:
      "Timeline laat zien of dit ‘toeval’ is — of voorspelbaar gedrag.",
    href: "/timeline",
    accent: "text-slate-300",
    gradient: "from-slate-400/30 via-slate-600/20 to-transparent",
    glow: "rgba(148,163,184,0.4)",
    visual: "⧗",
  },
];

/* ------------------------------------------------------------------ */
/* PAGE */
/* ------------------------------------------------------------------ */

export default function HomeClient() {
  const router = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.96]);

  return (
    <main className="relative min-h-screen text-white bg-black overflow-x-hidden">
      {/* ------------------------------------------------------------------ */}
      {/* BACKGROUND LAYERS */}
      {/* ------------------------------------------------------------------ */}
      <div className="fixed inset-0 -z-10">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950 via-black to-black" />

        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.22),transparent_65%)]" />

        {/* Grain */}
        <div className="absolute inset-0 opacity-[0.06] bg-[url('/noise.png')]" />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* HEADER */}
      {/* ------------------------------------------------------------------ */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tight">
            Deep<span className="text-blue-500">Tone</span>
          </span>

          <button
            onClick={() => router.push("/sign-in")}
            className="text-sm text-slate-300 hover:text-white transition"
          >
            Inloggen
          </button>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* HERO */}
      {/* ------------------------------------------------------------------ */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="pt-44 pb-40 px-6 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          Ze zeggen iets.
          <br />
          <span className="text-red-500">
            Maar het betekent iets anders.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto"
        >
          DeepTone analyseert niet wat er gezegd wordt —
          <br />
          maar wat er **gebeurt**.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-24 text-slate-500 text-3xl animate-bounce"
        >
          ↓
        </motion.div>
      </motion.section>

      {/* ------------------------------------------------------------------ */}
      {/* PERSONA GRID */}
      {/* ------------------------------------------------------------------ */}
      <section className="px-6 pb-52">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {personas.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{
                scale: 1.18,
                y: -24,
                boxShadow: `0 60px 160px ${p.glow}`,
              }}
              onClick={() => router.push(p.href)}
              className="
                group relative cursor-pointer
                rounded-3xl border border-slate-700/60
                bg-gradient-to-br from-slate-900 via-black to-black
                p-10 overflow-hidden
                transition-all duration-500
              "
            >
              {/* Background glow */}
              <div
                className={`
                  absolute inset-0 opacity-0 group-hover:opacity-100
                  transition duration-700
                  bg-gradient-to-br ${p.gradient}
                `}
              />

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <div className="text-5xl">{p.visual}</div>

                <p className="text-xs tracking-[0.3em] text-slate-400">
                  {p.title}
                </p>

                <p className={`text-xl font-semibold ${p.accent}`}>
                  {p.role}
                </p>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {p.description}
                </p>

                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  whileHover={{ opacity: 1, height: "auto" }}
                  className="text-sm text-slate-400 pt-2"
                >
                  {p.deep}
                </motion.div>
              </div>

              {/* Subtle border highlight */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-white/5 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FOOTER */}
      {/* ------------------------------------------------------------------ */}
      <footer className="pb-16 text-center text-slate-500 text-sm">
        DeepTone analyseert taal, geen mensen. Alles blijft privé.
      </footer>
    </main>
  );
}
