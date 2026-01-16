"use client";

import { useEffect, useState } from "react";

export const dynamic = "force-dynamic";


export default function AdminFeedbackPage() {
  const [feedback, setFeedback] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("deeptone_feedback");
    if (stored) {
      setFeedback(JSON.parse(stored));
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <h1 className="text-2xl font-bold mb-6">Feedback (Admin)</h1>

      {feedback.length === 0 && (
        <p className="text-slate-400">Nog geen feedback.</p>
      )}

      <div className="space-y-4">
        {feedback.map((f, i) => (
          <div
            key={i}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4"
          >
            <div className="text-sm text-slate-400">
              Tool: <b>{f.tool}</b> • {new Date(f.time).toLocaleString()}
            </div>

            <div className="mt-2">
              ⭐ {f.rating}/5
            </div>

            {f.message && (
              <p className="mt-2 text-slate-200">
                {f.message}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
