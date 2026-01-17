// app/analyze/page.tsx
import AnalyzeClient from "./AnalyzeClient";

export default function AnalyzePage() {
  return <AnalyzeClient />;
}
const res = await fetch("/api/analyze", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ Text }),
});
      