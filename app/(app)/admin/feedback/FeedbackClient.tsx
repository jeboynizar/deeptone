"use client";

import { useEffect, useState } from "react";
import { useUser, SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";

export default function AdminFeedbackPage() {
  const { user, isLoaded } = useUser();
  const [feedback, setFeedback] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const stored = localStorage.getItem("deeptone_feedback");
    if (stored) {
      setFeedback(JSON.parse(stored));
    }
  }, []);

  if (!isLoaded) return null;

  const role = user?.publicMetadata?.role;

  if (role !== "admin") {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <p className="text-slate-400 text-sm">
          Geen toegang.
        </p>
      </div>
    );
  }

  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>

      <SignedIn>
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8 max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">
            Feedback (Admin)
          </h1>

          {feedback.length === 0 && (
            <p className="text-slate-400">
              Nog geen feedback.
            </p>
          )}

          <div className="space-y-4">
            {feedback.map((f, i) => (
              <div
                key={i}
                className="bg-slate-900 border border-slate-800 rounded-xl p-4"
              >
                <div className="text-sm text-slate-400 mb-1">
                  Tool: <b>{f.tool}</b> •{" "}
                  {new Date(f.time).toLocaleString()}
                </div>

                <div className="text-yellow-400 text-sm mb-2">
                  ⭐ {f.rating}/5
                </div>

                {f.message && (
                  <p className="text-slate-200 text-sm">
                    {f.message}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </SignedIn>
    </>
  );
}
