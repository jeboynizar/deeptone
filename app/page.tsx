"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const personas = [
  {
    key: "tone",
    title: "Tone",
    role: "De Spiegel",
    description: "Laat zien hoe iets overkomt.",
    href: "/tone",
    accent: "text-violet-400",
    glow: "rgba(139,92,246,0.4)",
    visual: "🪞",
  },
  {
    key: "toxicity",
    title: "Toxicity",
    role: "De Beschermer",
    description: "Herkent schadelijke patronen.",
    href: "/toxicity",
    accent: "text-red-400",
    glow: "rgba(239,68,68,0.4)",
    visual: "🛡️",
  },
  {
    key: "strategie",
    title: "Strategie",
    role: "De Denker",
    description: "Ziet patronen en machtsverschuiving.",
    href: "/strategie",
    accent: "text-emerald-400",
    glow: "rgba(16,185,129,0.4)",
    visual: "♟️",
  },
  {
    key: "rewrite",
    title: "Rewrite",
    role: "De Verfijner",
    description: "Maakt taal helderder.",
    href: "/rewrite",
    accent: "text-blue-400",
    glow: "rgba(59,130,246,0.4)",
    visual: "✒️",
  },
  {
    key: "flirt",
    title: "Flirt",
    role: "De Speelse Spiegel",
    description: "Laat zien hoe je overkomt.",
    href: "/flirt",
    accent: "text-pink-400",
    glow: "rgba(236,72,153,0.4)",
    visual: "◇",
  },
  {
    key: "timeline",
    title: "Timeline",
    role: "De Chronist",
    description: "Brengt verloop in beeld.",
    href: "/timeline",
    accent: "text-slate-300",
    glow: "rgba(148,163,184,0.3)",
    visual: "⧗",
  },
];

export default function HomeClient() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(localStorage.getItem("deeptone_logged_in") === "true");
  }, []);

  function go(href: string) {
    if (!loggedIn) {
      localStorage.setItem("deeptone_redirect_after_login", href);
      router.push("/login");
      return;
    }
    router.push(href);
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-lg">
            Deep<span className="text-blue-500">Tone</span>
          </span>

          <button
            onClick={() => router.push(loggedIn ? "/dashboard" : "/login")}
            className="text-sm text-slate-300 hover:text-white"
          >
            {loggedIn ? "Dashboard" : "Inloggen"}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-black to-black" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                          w-[900px] h-[900px] rounded-full
                          bg-gradient-to-tr from-red-500/25 via-blue-500/10 to-transparent
                          blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-2xl text-center space-y-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Wat gebeurt hier
            <br />
            <span className="text-red-500">echt?</span>
          </h1>

          <p className="text-xl text-slate-400">
            DeepTone laat zien wat taal, toon en intentie
            daadwerkelijk doen.
          </p>

          <p className="text-sm text-slate-500">
            Kies een perspectief om mee te kijken
          </p>
        </motion.div>
      </section>

      {/* PERSONA GRID */}
      <section className="px-6 pb-32">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {personas.map((p, i) => (
            <motion.div
              key={p.key}
              onClick={() => go(p.href)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, boxShadow: `0 0 40px ${p.glow}` }}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-8 cursor-pointer"
            >
              <div className="text-5xl mb-6">{p.visual}</div>

              <p className="text-sm uppercase text-slate-500">
                {p.title}
              </p>
              <p className={`text-lg font-semibold ${p.accent}`}>
                {p.role}
              </p>
              <p className="text-slate-400 text-sm">
                {p.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* OVERGANG (FIX) */}
      <div className="relative h-32 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-transparent" />
      </div>

      {/* BIG CTA */}
      <section className="relative py-40 overflow-hidden bg-black">
        <div className="absolute inset-0">
          {/* glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[900px] h-[900px] rounded-full
                            bg-gradient-to-tr from-yellow-400/30 via-orange-300/20 to-transparent
                            blur-3xl" />
          </div>

          {/* vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative z-10 text-center space-y-10"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Dus.
            <br />
            Wat speelt hier echt?
          </h2>

          <button
            onClick={() => go("/analyze")}
            className="px-8 py-4 rounded-full bg-yellow-300 text-black font-semibold text-lg hover:bg-yellow-200"
          >
            Start analyse
          </button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="pb-12 text-center text-slate-500 text-sm">
        DeepTone analyseert taal, geen mensen. Alles blijft privé.
      </footer>
    </main>
  );
}
