import { describe, it, expect, vi, beforeAll } from "vitest";
import { POST } from "../../app/api/rewrite/route";

// Mock OpenAI client to avoid real API calls
vi.mock("openai", () => {
  return {
    default: class OpenAI {
      chat = {
        completions: {
          create: vi.fn(async () => ({
            choices: [
              {
                message: {
                  content: JSON.stringify({
                    advice: "Keep it short",
                    answers: [
                      {
                        label: "Calm",
                        text: "Sure, let's keep it simple.",
                        why_this_works: "It's clear and low-drama",
                      },
                    ],
                  }),
                },
              },
            ],
          })),
        },
      };
    },
  };
});

beforeAll(() => {
  process.env.OPENAI_API_KEY = "test-key";
});

describe("POST /api/rewrite", () => {
  it("returns 400 when text or intent is missing", async () => {
    const req = new Request("http://localhost/api/rewrite", {
      method: "POST",
      body: JSON.stringify({ text: "", intent: "" }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
  });

  it("returns rewritten answers when input is valid", async () => {
    const req = new Request("http://localhost/api/rewrite", {
      method: "POST",
      body: JSON.stringify({ text: "Hi", intent: "Be friendly" }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.result.advice).toBe("Keep it short");
    expect(Array.isArray(json.result.answers)).toBe(true);
    expect(json.result.answers[0]?.text).toBeDefined();
  });
});
