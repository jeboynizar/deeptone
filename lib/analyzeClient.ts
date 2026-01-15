import type { IntentEngineResult } from "./intentEngineTypes";

export async function analyzeConversation(text: string): Promise<IntentEngineResult> {
  const res = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  if (!res.ok) throw new Error("Analyse mislukt");

  return res.json();
}
