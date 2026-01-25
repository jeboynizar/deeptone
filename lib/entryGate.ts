export function needsEntryFlow(): boolean {
  if (typeof window === "undefined") return true;

  const acceptedDisclaimer =
    localStorage.getItem("deeptone_disclaimer") === "true";

  const loggedIn =
    localStorage.getItem("deeptone_logged_in") === "true";
  // ⬆️ vervang later door echte auth (Clerk/Supabase)

  return !acceptedDisclaimer || !loggedIn;
}
