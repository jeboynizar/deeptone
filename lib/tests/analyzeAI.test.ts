import { describe, it, expect, vi } from "vitest";
import * as ai from "../ai/analyzeAI";

describe("Analyzer AI call", () => {
  it("roept de AI-functie aan bij analyse", async () => {
    const spy = vi
      .spyOn(ai, "analyzeText")
      .mockResolvedValue(
        JSON.stringify({
          core_issue: "onduidelijkheid",
          signal: "twijfel",
          best_next_tool: "strategie",
          why_this_tool: "beslissing nodig",
          what_to_do_now: "niet reageren"
        })
      );

    const result = await ai.analyzeText("test gesprek");

    expect(spy).toHaveBeenCalledOnce();
    expect(spy).toHaveBeenCalledWith("test gesprek");
    expect(result).toContain("strategie");

    spy.mockRestore();
  });
});