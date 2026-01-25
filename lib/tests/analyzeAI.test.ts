import { describe, it, expect } from "vitest";
import { parseAnalyzeResult } from "../ai/analyzeAI";


describe("Analyzer business logic", () => {
  it("parsed AI response correct en kiest juiste tool", () => {
    const raw = JSON.stringify({
      core_issue: "onduidelijkheid",
      signal: "twijfel",
      best_next_tool: "strategie",
      why_this_tool: "er moet een beslissing komen",
      what_to_do_now: "niet reageren",
    });

    const result = parseAnalyzeResult(raw);

    expect(result.core_issue).toBe("onduidelijkheid");
    expect(result.signal).toBe("twijfel");
    expect(result.best_next_tool).toBe("strategie");
    expect(result.why_this_tool).toContain("beslissing");
  });
});
