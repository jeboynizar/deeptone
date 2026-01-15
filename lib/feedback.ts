const RUN_KEY = "deeptone_runs";
const FEEDBACK_GIVEN_KEY = "deeptone_feedback_given";

export function registerRun(): boolean {
  // alleen jij (via dev-flag)
  if (localStorage.getItem("deeptone_dev") !== "true") {
    return false;
  }

  // als feedback al is ingevuld → nooit meer
  if (localStorage.getItem(FEEDBACK_GIVEN_KEY) === "true") {
    return false;
  }

  const currentRuns =
    Number(localStorage.getItem(RUN_KEY) || "0") + 1;

  localStorage.setItem(RUN_KEY, String(currentRuns));

  // ✅ FEEDBACK OP ELKE 4e RUN
  return currentRuns % 4 === 0;
}

export function markFeedbackGiven(): void {
  localStorage.setItem(FEEDBACK_GIVEN_KEY, "true");
}
