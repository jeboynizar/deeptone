const RUN_KEY = "deeptone_runs_v2";
const FEEDBACK_GIVEN_KEY = "deeptone_feedback_given_v2";

function todayKey(): string {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

export function registerRun(): boolean {
  const today = todayKey();

  const stored = JSON.parse(localStorage.getItem(RUN_KEY) || "{}") as {
    date?: string;
    count?: number;
  };

  const isSameDay = stored.date === today;
  const count = (isSameDay ? stored.count || 0 : 0) + 1;

  localStorage.setItem(
    RUN_KEY,
    JSON.stringify({ date: today, count })
  );

  // Laat feedback alleen zien bij de 3e run van de dag, tenzij al gegeven vandaag.
  const feedbackGivenDate = localStorage.getItem(FEEDBACK_GIVEN_KEY);
  if (feedbackGivenDate === today) return false;

  return count === 3;
}

export function markFeedbackGiven(): void {
  localStorage.setItem(FEEDBACK_GIVEN_KEY, todayKey());
}
