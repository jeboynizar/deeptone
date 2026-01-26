"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const personas = [
  {
    key: "tone",
    title: "TONE",
    role: "De Spiegel",
    description:
      "Wil je overkomen als een echte zakenman — of als iemand die iets probeert te zijn?",
    extra:
      "Zie hoe jouw woorden je positioneren. Macht, zekerheid en geloofwaardigheid worden hier zichtbaar.",
    href: "/tone",
    accent: "text-violet-400",
    glow: "rgba(139,92,246,0.35)",
    visual: "🪞",
  },
  {
    key: "toxicity",
    title: "TOXICITY",
    role: "De Beschermer",
    description: "Herkent schadelijke patronen voordat ze schade doen.",
    href: "/toxicity",
    accent: "text-red-400",
    glow: "rgba(239,68,68,0.35)",
    visual: "🛡️",
  },
  {
    key: "strategie",
    title: "STRATEGIE",
    role: "De Denker",
    description: "Ziet machtsverschuivingen en verborgen zetten.",
    href: "/strategie",
    accent: "text-emerald-400",
    glow: "rgba(16,185,129,0.35)",
    visual: "♟️",
  },
  {
    key: "rewrite",
    title: "REWRITE",
    role: "De Verfijner",
    description: "Maakt taal helder zonder je intentie te verliezen.",
    href: "/rewrite",
    accent: "text-blue-400",
    glow: "rgba(59,130,246,0.35)",
    visual: "✒️",
  },
  {
    key: "flirt",
    title: "FLIRT",
    role: "De Speelse Spiegel",
    description: "Laat zien hoe je écht overkomt.",
    href: "/flirt",
    accent: "text-pink-400",
    glow: "rgba(236,72,153,0.35)",
    visual: "◇",
  },
  {
    key: "timeline",
    title: "TIMELINE",
    role: "De Chronist",
    description: "Brengt verloop en herhaling in beeld.",
    href: "/timeline",
    accent: "text-slate-300",
    glow: "rgba(148,163,184,0.3)",
    visual: "⧗",
  },
];

export default function HomeClient() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 via-slate-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_60%)]" />
      </div>

      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-slate-800 bg-black/60 backdrop-blur">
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

      {/* HERO */}
      <section className="pt-40 pb-32 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold leading-tight"
        >
          Ze zeggen iets.
          <br />
          <span className="text-red-500">Maar het betekent iets anders.</span>
        </motion.h1>

        <p className="mt-6 text-xl text-slate-400">
          Zie wat er écht speelt.
        </p>

        <div className="mt-16 text-slate-500 text-2xl animate-bounce">↓</div>
      </section>

      {/* CARDS */}
      <section className="px-6 pb-40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {personas.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{
                scale: 1.15,
                y: -18,
                boxShadow: `0 40px 120px ${p.glow}`,
              }}
              className="
                group relative cursor-pointer
                rounded-2xl border border-slate-700/60
                bg-gradient-to-br from-slate-900 via-slate-950 to-black
                p-8 overflow-hidden
              "
              onClick={() => router.push(p.href)}
            >
              {/* GLOW */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_65%)]" />
              </div>

              {/* CONTENT */}
              <div className="relative z-10">
                <div className="text-5xl mb-5">{p.visual}</div>

                <p className="text-xs tracking-widest text-slate-400 mb-1">
                  {p.title}
                </p>

                <p className={`text-lg font-semibold ${p.accent}`}>
                  {p.role}
                </p>

                <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                  {p.description}
                </p>

                {/* EXTRA (ALLEEN BIJ TONE / HOVER) */}
                {p.extra && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    whileHover={{ opacity: 1, height: "auto" }}
                    className="mt-4 text-sm text-slate-400"
                  >
                    {p.extra}
                  </motion.p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pb-12 text-center text-slate-500 text-sm">
        DeepTone analyseert taal, geen mensen. Alles blijft privé.
      </footer>
    </main>
  );
}
