"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { SignedIn, SignedOut, useUser } from "@clerk/nextjs";

const personas = [
  {
    key: "tone",
    title: "TONE",
    role: "The Mirror",
    description: "How a message comes across (tone, warmth, sharpness).",
    href: "/tone",
    image: "/personas/tone.png",
    accent: "text-violet-400",
  },
  {
    key: "toxic",
    title: "TOXICITY",
    role: "The Guard",
    description: "Spot harmful or manipulative patterns early.",
    href: "/toxicity",
    image: "/personas/toxic.png",
    accent: "text-red-400",
  },
  {
    key: "strategie",
    title: "STRATEGIE",
    role: "The Strategist",
    description: "See hidden intent and what the other side wants.",
    href: "/strategie",
    image: "/personas/strategie.png",
    accent: "text-emerald-400",
  },
  {
    key: "rewrite",
    title: "REWRITE",
    role: "The Refiner",
    description: "Improve your wording without losing intent.",
    href: "/rewrite",
    image: "/personas/rewrite.png",
    accent: "text-blue-400",
  },
  {
    key: "flirt",
    title: "FLIRT",
    role: "The Playful Mirror",
    description: "Make attraction clearer with human replies.",
    href: "/flirt",
    image: "/personas/flirt.png",
    accent: "text-pink-400",
  },
  {
    key: "chronolist",
    title: "TIMELINE",
    role: "The Chronist",
    description: "See patterns over time and what likely comes next.",
    href: "/timeline",
    image: "/personas/chronolist.png",
    accent: "text-slate-200",
  },
];

export default function HomeClient() {
  const router = useRouter();
  const toolsRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef<HTMLDivElement>(null);
  const loginLocked = false;
  const { isSignedIn, user } = useUser();

  function scrollToHow() {
    howRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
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
          <div className="flex items-center gap-3">
            <SignedOut>
              <Link
                href="/sign-in"
                className={`text-sm text-slate-300 hover:text-white ${loginLocked ? "opacity-50 cursor-not-allowed" : ""}`}
                aria-disabled={loginLocked}
                aria-label="Log in"
              >
                Log in
              </Link>
            </SignedOut>
            <SignedIn>
              <div className="flex items-center gap-2 text-sm text-slate-200">
                <span className="hidden sm:inline text-slate-400">Signed in</span>
                <Link
                  href="/dashboard"
                  className="px-3 py-1.5 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-500 transition"
                >
                  Open app
                </Link>
              </div>
            </SignedIn>
          </div>
        </div>
      </header>

      {/* FREE PERIOD NOTICE */}
      <div className="mt-16 w-full bg-emerald-600/15 border-b border-emerald-500/30 text-emerald-100 text-center py-2 px-4">
        DeepTone is free until 28 February 2026.
      </div>

      {/* INTRO / UITLEG */}
      <section className="pt-44 pb-20 px-6 text-center max-w-3xl mx-auto">
        <p className="text-base md:text-lg uppercase tracking-[0.28em] text-slate-200 font-semibold mb-7">DeepTone</p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold leading-tight"
        >
          Paste a message and uncover the hidden tone, intent, and strategy.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-xl text-slate-300 leading-relaxed"
        >
          One action: paste your text. One output: advice plus three ready-to-send replies.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 text-slate-400"
        >
          We surface emotional tone, psychological strategy, and what the other person is trying to achieve.
        </motion.p>

        <p className="mt-4 text-slate-400 text-sm">Any language works; replies and advice return in the language you paste.</p>

        {isSignedIn && (
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/70 border border-slate-800 text-sm text-slate-200">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
            Signed in{user?.primaryEmailAddress?.emailAddress ? ` as ${user.primaryEmailAddress.emailAddress}` : ""}
            <Link href="/dashboard" className="text-sky-300 hover:text-sky-200 font-semibold ml-2">Go to dashboard</Link>
          </div>
        )}

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/sign-in?redirect=/analyze"
            className="px-8 py-3 rounded-full bg-yellow-300 text-black font-semibold text-lg hover:bg-yellow-200 transition"
          >
            Go to app
          </Link>
          <button
            onClick={scrollToHow}
            className="px-8 py-3 rounded-full border border-slate-700 text-slate-100 font-semibold text-lg hover:border-slate-500 transition"
          >
            How it works
          </button>
        </div>

        <p className="mt-4 text-slate-500 text-sm">AI-powered. Je tekst wordt niet opgeslagen. Geen marketing trackers. Owner: Xerova (deeptone@xerova.info).</p>
      </section>

      {/* FUNCTIES */}
      <section ref={toolsRef} className="px-6 pb-32">
        <div className="max-w-4xl mx-auto text-center mb-12 space-y-3">
          <h2 className="text-3xl font-extrabold">What you get</h2>
          <p className="text-slate-300">
            One line of advice and ready answers per perspective (analyze, flirt, rewrite, tone,
            strategie, timeline, toxicity). Pick a tool and continue with the same input.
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
                  {p.key === "tone" && "How a message comes across (tone, warmth, sharpness)."}
                  {p.key === "toxic" && "Spot harmful or manipulative patterns early."}
                  {p.key === "strategie" && "See hidden intent and what the other side wants."}
                  {p.key === "rewrite" && "Improve your wording without losing intent."}
                  {p.key === "flirt" && "Make attraction clearer with human replies."}
                  {p.key === "chronolist" && "See patterns over time and what likely comes next."}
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
          Ready to see what’s really happening?
        </motion.h2>
      </section>

      {/* HOW IT WORKS - SCROLL TARGET */}
      <section ref={howRef} className="px-6 pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-6">
          <div className="lg:col-span-1 space-y-3">
            <p className="text-sm uppercase tracking-wide text-slate-400">How it works</p>
            <h3 className="text-2xl font-bold text-white">Start in 10 seconds</h3>
            <p className="text-slate-300">Paste one message. DeepTone analyzes tone and intent. You see what sits under the words.</p>
            <p className="text-slate-400 text-sm">Scroll voor de demo en jouw beurt.</p>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-xs uppercase text-slate-400 font-semibold mb-1">1. Paste text</p>
              <p className="text-white">them: Okay, sure. <span className="text-slate-500">/</span> me: ?</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-xs uppercase text-slate-400 font-semibold mb-1">2. DeepTone analyzes</p>
              <p className="text-white">Tone: passive, avoiding. Intent: keeping distance.</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-xs uppercase text-slate-400 font-semibold mb-1">3. You get guidance</p>
              <p className="text-white">Main insight + ready-to-send replies and risks.</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Why it matters</p>
              <p className="text-white">We surface intent so you know why the other side says what they say.</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Privacy</p>
              <p className="text-white">We don’t store your pasted text. Dashboard items stay in your browser.</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Speed</p>
              <p className="text-white">~5 seconds to get a main insight and three replies.</p>
            </div>
          </div>
        </div>

      </section>

      {/* DEMO */}
      <section ref={demoRef} className="px-6 pb-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
            <p className="text-xs uppercase text-slate-400 font-semibold mb-2">Demo input</p>
            <p className="text-white text-lg">"Is good."</p>
            <p className="text-slate-400 text-sm mt-2">Short, vague reply → low clarity</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-2">
            <p className="text-xs uppercase text-slate-400 font-semibold">Demo output</p>
            <p className="text-white"><span className="text-slate-400">Tone:</span> distant</p>
            <p className="text-white"><span className="text-slate-400">Emotion:</span> low engagement</p>
            <p className="text-white"><span className="text-slate-400">Strategy:</span> avoiding conflict</p>
            <p className="text-white"><span className="text-slate-400">Risk:</span> miscommunication</p>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-slate-200 text-lg font-semibold">Ready for your turn?</p>
        </div>
      </section>

      {/* YOUR TURN INPUT */}
      <section className="px-6 pb-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-3">
            <p className="text-xs uppercase text-slate-400 font-semibold">Your turn</p>
            <textarea
              className="w-full h-40 bg-black/40 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              placeholder="Paste one message to see how we read it."
            />
            <p className="text-slate-500 text-sm">Paste a single message in any language; you’ll continue in the analyzer after login and get output in that language.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-2">
            <p className="text-xs uppercase text-slate-400 font-semibold">What you’ll see</p>
            <p className="text-white"><span className="text-slate-400">Tone:</span> distant</p>
            <p className="text-white"><span className="text-slate-400">Emotion:</span> low engagement</p>
            <p className="text-white"><span className="text-slate-400">Strategy:</span> avoiding conflict</p>
            <p className="text-white"><span className="text-slate-400">Risk:</span> miscommunication</p>
          </div>
        </div>
        <div className="mt-6 flex justify-center">
          <Link
            href="/sign-in?redirect=/analyze"
            className="px-6 py-3 rounded-full bg-yellow-300 text-black font-semibold hover:bg-yellow-200 transition"
          >
            Open analyzer
          </Link>
        </div>
      </section>

      {/* READY */}
      <section ref={readyRef} className="px-6 pb-16 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">You’re ready</p>
          <h3 className="text-3xl font-bold text-white">Open the analyzer and paste your text</h3>
          <p className="text-slate-300">After login we drop you straight into the analyzer so you stay in flow.</p>
          <p className="text-slate-400 text-sm">Log in via de knop bovenaan om direct door te gaan.</p>
        </div>
      </section>

      {/* TERMS */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-3">
          <h3 className="text-xl font-bold text-white">Terms & Conditions (summary)</h3>
          <p className="text-sm text-slate-300">By using DeepTone you agree to these basics. For sensitive situations, use judgment and do not submit confidential data.</p>
          <ul className="list-disc list-inside space-y-1 text-slate-200 text-sm">
            <li>Purpose: DeepTone analyzes text to surface tone, intent, and suggested replies.</li>
            <li>Privacy: We do not store your pasted text; dashboard data stays in your browser. Avoid submitting personal or sensitive data.</li>
            <li>AI use: Outputs are AI-generated and may be imperfect; you remain responsible for how you use them.</li>
            <li>Fair use: No harassment, illegal content, or abuse of the service.</li>
            <li>Availability: Service is provided as-is, without guarantees of uptime.</li>
            <li>Liability: We are not liable for decisions you make based on the output.</li>
            <li>Contact: Xerova — deeptone@xerova.info. KVK: 99634546.</li>
          </ul>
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
            <p>Your text goes through our API; dashboard items stay in your browser.</p>
            <p>No marketing trackers; don’t share sensitive data.</p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-white">Status</p>
            <p>Free until 28 February 2026.</p>
            <p>Built for clarity: advice first, ready-to-send answer next.</p>
            <p>Terms: continue only after accepting below.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}