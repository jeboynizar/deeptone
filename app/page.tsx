"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const personas = [
  {
    key: "tone",
    title: "Tone",
    role: "De Spiegel",
    description:
      "Wil je overkomen als een echte zakenman — of als iemand die iets probeert te zijn?",
    href: "/tone",
    accent: "text-violet-400",
    visual: "🪞",
    image: "C:\\ChatGPT Image 26 jan 2026, 01_30_26.png",
  },
  {
    key: "toxicity",
    title: "Toxicity",
    role: "De Beschermer",
    description: "Herkent schadelijke patronen voordat ze schade doen.",
    href: "/toxicity",
    accent: "text-red-400",
    visual: "🛡️",
  },
  {
    key: "strategie",
    title: "Strategie",
    role: "De Denker",
    description: "Ziet machtsverschuivingen en verborgen zetten.",
    href: "/strategie",
    accent: "text-emerald-400",
    visual: "♟️",
  },
  {
    key: "rewrite",
    title: "Rewrite",
    role: "De Verfijner",
    description: "Maakt taal helder zonder je intentie te verliezen.",
    href: "/rewrite",
    accent: "text-blue-400",
    visual: "✒️",
  },
  {
    key: "flirt",
    title: "Flirt",
    role: "De Speelse Spiegel",
    description: "Laat zien hoe je écht overkomt.",
    href: "/flirt",
    accent: "text-pink-400",
    visual: "◇",
  },
  {
    key: "timeline",
    title: "Timeline",
    role: "De Chronist",
    description: "Brengt verloop en herhaling in beeld.",
    href: "/timeline",
    accent: "text-slate-300",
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
      router.push("/sign-in");
      return;
    }
    router.push(href);
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-lg">
            Deep<span className="text-blue-500">Tone</span>
          </span>

          <button
            onClick={() => router.push(loggedIn ? "/dashboard" : "/sign-in")}
            className="text-sm text-slate-300 hover:text-white"
          >
            {loggedIn ? "Dashboard" : "Inloggen"}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-black to-black" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-2xl text-center space-y-8"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold">
            Wat gebeurt hier
            <br />
            <span className="text-red-500">echt?</span>
          </h1>

          <p className="text-xl text-slate-400">
            DeepTone laat zien wat taal, toon en intentie
            <br className="hidden md:block" />
            daadwerkelijk doen.
          </p>
        </motion.div>
      </section>

      {/* PERSONA GRID */}
      <section className="px-6 pb-40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {personas.map((p, i) => (
            <motion.div
              key={p.key}
              onClick={() => go(p.href)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-8 cursor-pointer"
            >
              {/* BACKGROUND */}
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black" />

                {p.image && (
                  <img
                    src={p.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100 transition-all duration-700 ease-out"
                  />
                )}

                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
              </div>

              {/* CONTENT */}
              <div className="relative z-10 space-y-2">
                <div className="text-5xl mb-4">{p.visual}</div>

                <p className="text-sm uppercase tracking-wide text-slate-400">
                  {p.title}
                </p>

                <p className={`text-lg font-semibold ${p.accent}`}>
                  {p.role}
                </p>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {p.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-40 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 space-y-8"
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
