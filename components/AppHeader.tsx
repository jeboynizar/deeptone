"use client";

import { motion } from "framer-motion";
import AppHeader from "@/components/AppHeader";

export default function HomeClient() {
  return (
    <main className="min-h-screen bg-black text-white">
      <AppHeader />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        {/* BACKGROUND */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-black to-black" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                          w-[900px] h-[900px] rounded-full
                          bg-gradient-to-tr from-red-500/25 via-blue-500/10 to-transparent
                          blur-3xl" />
        </div>
        

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-2xl text-center space-y-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Wat gebeurt hier
            <br />
            <span className="text-red-500">echt?</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400">
            DeepTone laat zien wat taal, toon en intentie
            <br className="hidden md:block" />
            daadwerkelijk doen.
          </p>

          <span className="inline-flex items-center px-6 py-3 rounded-full bg-blue-600/90 text-lg font-semibold">
            Start via de header →
          </span>

          <p className="text-sm text-slate-500">
            Geen marketing. Geen ruis. Alleen inzicht.
          </p>
        </motion.div>
      </section>

      {/* BIG CTA SECTION */}
      <section className="relative py-40 overflow-hidden">
        {/* BACKGROUND BANDS */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-800/40 via-slate-700/20 to-slate-800/40" />
          <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-1/6 w-full bg-white/5"
              />
            ))}
          </div>

          {/* CENTER GLOW */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-orange-400/40 via-yellow-300/30 to-transparent blur-3xl" />
          </div>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 text-center space-y-10">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Dus.
            <br />
            Wat heb je nu nodig?
          </h2>

          <button
            className="
              px-8 py-4 rounded-full
              bg-yellow-300 text-black
              font-semibold text-lg
              hover:bg-yellow-200 transition
            "
          >
            Start analyse
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pb-12 text-center text-slate-500 text-sm">
        DeepTone analyseert taal, geen mensen. Alles blijft lokaal.
      </footer>
    </main>
  );
}
