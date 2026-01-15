export type Conversation = {
  id: string;
  title: string;
  updatedAt: number;
  messages: { role: "user" | "assistant"; content: string }[];
};

const key = (userId: string) => `deeptone_convos_${userId}`;

export function listConvos(userId: string): Conversation[] {
  try {
    return JSON.parse(localStorage.getItem(key(userId)) || "[]");
  } catch {
    return [];
  }
}

export function saveConvo(userId: string, convo: Conversation) {
  const all = listConvos(userId);
  const next = [convo, ...all.filter((c) => c.id !== convo.id)].sort(
    (a, b) => b.updatedAt - a.updatedAt
  );
  localStorage.setItem(key(userId), JSON.stringify(next));
}

export function deleteConvo(userId: string, id: string) {
  const all = listConvos(userId).filter((c) => c.id !== id);
  localStorage.setItem(key(userId), JSON.stringify(all));
}
