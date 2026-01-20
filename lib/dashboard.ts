export type DashboardTool =
  | "rewrite"
  | "flirt"
  | "strategie"
  | "toxicity"
    | "timeline"
    | "tone";

export type DashboardItem = {
  id: string;
  tool: DashboardTool;
  label: string;
  text: string;
  meta?: string;
  createdAt: string;
};

const STORAGE_KEY = "deeptone_dashboard";

export function getDashboard(): DashboardItem[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveToDashboard(item: DashboardItem) {
  if (typeof window === "undefined") return;

  const existing = getDashboard();
  const next = [item, ...existing].slice(0, 20);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function clearDashboard() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
