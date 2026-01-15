export type ToolName =
  | "Flirt"
  | "Rewrite"
  | "Strategie"
  | "Timeline"
  | "Toxicity";

const STORAGE_KEY = "deeptone_conversations";

export function saveConversation(
  tool: ToolName,
  input: string,
  result: any
) {
  const existing = JSON.parse(
    sessionStorage.getItem(STORAGE_KEY) || "[]"
  );

  const entry = {
    id: crypto.randomUUID(),
    tool, // 👈 NU ALTIJD CORRECT
    input,
    result,
    time: new Date().toISOString(),
  };

  sessionStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([entry, ...existing].slice(0, 20))
  );

  return entry.id;
}
