"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
  const inputRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef<HTMLDivElement>(null);
  const [showExample, setShowExample] = useState(true);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [tourDone, setTourDone] = useState(false);

  function handleDemoRun() {
    setShowExample(true);
    try {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("deeptone_input", "them: Okay, sure.\nme: ?");
      }
    } catch (e) {
      // ignore storage issues
    }
    router.push("/analyze");
  }

  const steps = [
    {
      title: "Step 1: analyze here",
      body: "Paste your message in Analyze to see tone, intent, and strategy.",
      actionLabel: "Go to input",
      action: scrollToInput,
    },
    {
      title: "Step 2: preview output",
      body: "Hit 'Run example' to view the exact output format before sending your own text.",
      actionLabel: "Run example",
      action: handleDemoRun,
    },
    {
      title: "Step 3: continue in a tool",
      body: "Pick Analyze, Tone, Flirt, or another tool and keep the same text context.",
      actionLabel: "Go to tools",
      action: () => scrollToTools(false),
    },
  ];

  const atLastStep = tourStep === steps.length - 1;
  const loginLocked = false;

  function scrollToTools(openTour?: boolean) {
    toolsRef.current?.scrollIntoView({ behavior: "smooth" });
    if (openTour && !tourDone) {
      setTourOpen(true);
      setTourStep(0);
    }
  }

  function scrollToInput() {
    inputRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function startAnalyzeFlow() {
    howRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function goToDemo() {
    demoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function goToReady() {
    readyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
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
            onClick={() => !loginLocked && router.push("/sign-in")}
            className={`text-sm text-slate-300 hover:text-white ${loginLocked ? "opacity-50 cursor-not-allowed" : ""}`}
            aria-disabled={loginLocked}
            title={loginLocked ? "Complete the steps to unlock sign-in" : undefined}
          >
            Log in
          </button>
        </div>
      </header>

      {/* FREE PERIOD NOTICE */}
      <div className="mt-16 w-full bg-emerald-600/15 border-b border-emerald-500/30 text-emerald-100 text-center py-2 px-4">
        DeepTone is free until 28 February 2026.
      </div>

      {/* INTRO / UITLEG */}
      <section className="pt-44 pb-20 px-6 text-center max-w-3xl mx-auto">
        <p className="text-base md:text-lg uppercase tracking-[0.28em] text-slate-200 font-semibold mb-4">DeepTone</p>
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

        <div className="mt-10 flex flex-col items-center gap-3">
          <button
            onClick={startAnalyzeFlow}
            className="px-8 py-3 rounded-full bg-yellow-300 text-black font-semibold text-lg hover:bg-yellow-200 transition"
          >
            Analyze text
          </button>
          <p className="text-slate-500 text-sm">AI-powered. Your text isn’t stored. No marketing trackers. Owner: Xerova (deeptone@xerova.info).</p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-slate-200">
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">Step: paste your text</span>
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">Output: advice + 3 replies</span>
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">Speed: ~5 seconds</span>
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">No storage. No trackers.</span>
          <span className="px-3 py-2 rounded-full border border-slate-700 bg-slate-900">We look at why, not just what</span>
        </div>

        {/* SCROLL PIJL */}
        <button
          onClick={() => scrollToTools(true)}
          className="mt-10 text-4xl text-slate-300 animate-bounce hover:text-white transition"
          aria-label="Scroll to features"
        >
          ↓
        </button>
      </section>

      {/* EXAMPLE SNAPSHOT */}
      <section className="px-6 pb-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
            <p className="text-xs uppercase text-slate-400 font-semibold mb-2">Example input</p>
            <p className="text-white text-lg">"Is good."</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-2">
            <p className="text-xs uppercase text-slate-400 font-semibold">Example output</p>
            <p className="text-white"><span className="text-slate-400">Tone:</span> distant</p>
            <p className="text-white"><span className="text-slate-400">Emotion:</span> low engagement</p>
            <p className="text-white"><span className="text-slate-400">Strategy:</span> avoiding conflict</p>
            <p className="text-white"><span className="text-slate-400">Risk:</span> miscommunication</p>
          </div>
        </div>
      </section>

      {/* ZO WERKT HET */}
      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-6">
          <div className="lg:col-span-1 space-y-3">
            <p className="text-sm uppercase tracking-wide text-slate-400">How it works</p>
            <h3 className="text-2xl font-bold text-white">Start in 10 seconds</h3>
            <p className="text-slate-300">Paste one message. DeepTone analyzes tone and intent. You see what sits under the words.</p>
            <button
              onClick={scrollToInput}
              className="px-5 py-3 rounded-xl bg-yellow-300 text-black font-semibold hover:bg-yellow-200 transition"
            >
              Start with your text
            </button>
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
              <p className="text-xs uppercase text-slate-400 font-semibold mb-1">3. You see</p>
              <p className="text-white">Tone, intent, and strategy, plus replies to send.</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-blue-600/40 bg-blue-600/10 p-4">
              <p className="text-xs uppercase text-blue-300 font-semibold mb-1">What you get out</p>
              <p className="text-white">A fast read on tone, intent, and strategy, plus three replies you can send immediately.</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Privacy</p>
              <p className="text-white">Text is not stored. DeepTone uses AI to analyze communication. Contact: deeptone@xerova.info.</p>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO INPUT + SAMPLE */}
      <section ref={inputRef} className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-wide text-slate-400 mb-2">Demo</p>
            <h3 className="text-2xl font-bold mb-4">Paste text (or use the example)</h3>
            <textarea
              className="w-full h-48 bg-black/40 border border-slate-800 rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              defaultValue={`them: Okay, sure.
              me: ?`}
              readOnly
            />
              <p className="text-slate-500 text-sm mt-3">Send your real input via the tools. This example shows exactly what you get.</p>
            <button
              onClick={handleDemoRun}
              className="mt-4 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold"
            >
              Run example
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-4">
            <p className="text-sm uppercase tracking-wide text-slate-400">Example output</p>
            {!showExample ? (
              <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-6 text-slate-500 text-sm text-center">
                Click "Run example" to see the fixed demo result.
              </div>
            ) : (
              <>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <p className="text-xs uppercase text-blue-300 font-semibold mb-1">Advice</p>
                  <p className="text-white">Ask a short follow-up and put the ball with them.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Tone</p>
                    <p className="text-white">Passive, distant, avoiding.</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Strategy</p>
                    <p className="text-white">Delaying or shutting down without committing.</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <p className="text-xs uppercase text-slate-400 font-semibold mb-1">Intent</p>
                    <p className="text-white">Keeping distance, dodging responsibility.</p>
                  </div>
                </div>

                <div className="rounded-xl border border-blue-600/50 bg-blue-600/10 p-4">
                  <p className="text-xs uppercase text-blue-300 font-semibold mb-1">Ready-to-send reply</p>
                  <p className="text-white text-lg">Got it. What do you need from me now?</p>
                </div>
              </>
            )}
          </div>
        </div>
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

        <button
          onClick={startAnalyzeFlow}
          className="mt-10 px-10 py-4 rounded-full bg-yellow-300 text-black font-semibold text-lg hover:bg-yellow-200 transition"
        >
          Start analysis
        </button>
      </section>

      {/* HOW IT WORKS - SCROLL TARGET */}
      <section ref={howRef} className="px-6 pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-6">
          <div className="lg:col-span-1 space-y-3">
            <p className="text-sm uppercase tracking-wide text-slate-400">How it works</p>
            <h3 className="text-2xl font-bold text-white">Start in 10 seconds</h3>
            <p className="text-slate-300">Paste one message. DeepTone analyzes tone and intent. You see what sits under the words.</p>
            <button
              onClick={goToDemo}
              className="px-5 py-3 rounded-xl bg-yellow-300 text-black font-semibold hover:bg-yellow-200 transition"
            >
              Next: see a demo
            </button>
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
          <button
            onClick={goToReady}
            className="text-3xl text-slate-400 hover:text-white animate-bounce"
            aria-label="Go to ready step"
          >
            ↓
          </button>
        </div>
      </section>

      {/* READY */}
      <section ref={readyRef} className="px-6 pb-16 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">You’re ready</p>
          <h3 className="text-3xl font-bold text-white">Open the analyzer and paste your text</h3>
          <p className="text-slate-300">After login we drop you straight into the analyzer so you stay in flow.</p>
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={() => router.push("/sign-in?redirect=/analyze")}
              className="px-6 py-3 rounded-full bg-yellow-300 text-black font-semibold hover:bg-yellow-200 transition"
            >
              Go to analyzer
            </button>
            <button
              onClick={() => router.push("/analyze")}
              className="text-3xl text-slate-400 hover:text-white animate-bounce"
              aria-label="Open analyzer"
            >
              ↓
            </button>
          </div>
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