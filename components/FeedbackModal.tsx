"use client";

import { useState } from "react";
import { markFeedbackGiven } from "@/lib/feedback";

export default function FeedbackModal({
  tool,
  onClose,
}: {
  tool: string;
  onClose: () => void;
}) {
  const [rating, setRating] = useState<number | null>(null);
  const [text, setText] = useState("");

  function submit() {
    const existing = JSON.parse(
      localStorage.getItem("deeptone_feedback") || "[]"
    );

    existing.push({
      tool,
      rating,
      text,
      time: new Date().toISOString(),
    });

    localStorage.setItem(
      "deeptone_feedback",
      JSON.stringify(existing)
    );

    markFeedbackGiven();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center px-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md space-y-4">
        <h2 className="text-lg font-semibold">Korte feedback 🙏</h2>

        <p className="text-slate-400 text-sm">
          Wat vind je tot nu toe van DeepTone?
        </p>

        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setRating(n)}
              className={`text-2xl ${
                rating && rating >= n
                  ? "text-yellow-400"
                  : "text-slate-600"
              }`}
            >
              ★
            </button>
          ))}
        </div>

        <textarea
          placeholder="Wat werkt goed? Wat mist er?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-24 bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm"
        />

        <button
          onClick={submit}
          disabled={!rating}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold disabled:opacity-50"
        >
          Verstuur feedback
        </button>

        <button
          onClick={() => {
            markFeedbackGiven();
            onClose();
          }}
          className="w-full text-xs text-slate-500"
        >
          Misschien later
        </button>
      </div>
    </div>
  );
}
