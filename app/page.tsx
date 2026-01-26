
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

      {/* HERO */}
      <section className="pt-40 pb-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold"
        >
          Ze zeggen iets.
          <br />
          <span className="text-red-500">Maar het betekent iets anders.</span>
        </motion.h1>

        <p className="mt-6 text-xl text-slate-400">
          Zie wat er écht speelt.
        </p>

        {/* SCROLL ARROW */}
        <div className="mt-16 text-3xl text-slate-500 animate-bounce">↓</div>
      </section>

      {/* PERSONA GRID */}
      <section className="px-6 pb-40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {personas.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.18, y: -20 }}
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

              {/* DARK OVERLAY */}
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

      {/* FOOTER */}
      <footer className="pb-12 text-center text-slate-500 text-sm">
        DeepTone analyseert taal, geen mensen. Alles blijft privé.
      </footer>
    </main>
  );
}
