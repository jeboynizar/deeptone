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
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-black to-black" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                          w-[800px] h-[800px] rounded-full
                          bg-gradient-to-tr from-red-500/20 via-blue-500/10 to-transparent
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
            DeepTone helpt je begrijpen wat taal, toon en intentie
            <br className="hidden md:block" />
            **daadwerkelijk doen**.
          </p>

          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-6 py-3
                             rounded-full bg-blue-600/90
                             text-lg font-semibold">
              Start via de header →
            </span>
          </div>

          <p className="text-sm text-slate-500">
            Geen marketing. Geen ruis. Alleen inzicht.
          </p>
        </motion.div>
      </section>

      {/* CONTEXT SECTION */}
      <section className="border-t border-slate-800 py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-16 text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold"
          >
            Wanneer gebruik je DeepTone?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Twijfel",
                text: "Je voelt dat iets niet klopt, maar je kan het niet plaatsen.",
              },
              {
                title: "Spanning",
                text: "Een gesprek blijft hangen of voelt verkeerd aan.",
              },
              {
                title: "Beslissing",
                text: "Je wilt reageren zonder jezelf te verliezen.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-8"
              >
                <h3 className="text-lg font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-400">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pb-12 text-center text-slate-500 text-sm">
        DeepTone analyseert taal, geen mensen. Alles blijft lokaal.
      </footer>
    </main>
  );
}
