// ✅ PURE BUSINESS LOGIC
export function containsNumbers(text: string): boolean {
  if (!text || text.trim() === "") return true; // leeg = ongeldig
  return /\d/.test(text);
}
