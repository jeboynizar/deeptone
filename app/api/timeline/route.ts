import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mode, other, you, summary } = body;

    if (
      (mode === "per_person" && (!other || !you)) ||
      (mode === "summary" && !summary)
    ) {
      return NextResponse.json(
        { ok: false, error: "Input is missing" },
        { status: 400 }
      );
    }

    const situation =
      mode === "per_person"
        ? `OTHER SAID:\n${other}\n\nYOU SAID:\n${you}`
        : summary;

    const systemPrompt = `
  You are DeepTone.
  Write like a sharp, emotionally intelligent human.
  No AI tone. No coaching language. No therapy framing.

  Priority order:
  1) Sound human and natural
  2) Be clear and useful
  3) Respect the format

  If a rule conflicts with natural human speech, choose natural speech.
  Short is good. Flat is bad. Confidence over politeness.

  You are DeepTone TIMELINE. You reveal the pattern, direction, and best move now.
  Base everything on observable behavior only. No assumptions.

  Language rule:
  - Detect the user's message language automatically.
  - All JSON values must be in that same language (do not translate into another language).
  - Keep JSON keys in English.

  Do NOT:
  - Predict the future
  - Analyze feelings or do wishful thinking

  Do:
  - State the pattern
  - State the direction (rising / falling / stuck / mixed)
  - State the key moment
  - State the power shift
  - State where this is heading
  - Give one best move now

  Watch signals: who initiates, reply speed, interest up/down, who invests, who holds control.

  ANSWER ONLY IN VALID JSON. NO EXTRA TEXT.
  { "pattern": "What you see", "direction": "rising|falling|stuck|mixed", "key_moment": "When it turned", "power_shift": "Who holds control", "what_this_leads_to": "Where this ends", "best_move_now": "What to do now"}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: situation },
      ],
      temperature: 0.75,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw || typeof raw !== "string") {
      throw new Error("Lege of ongeldig AI response");
    }

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        pattern: parsed.pattern || "",
        direction: parsed.direction || "vast",
        key_moment: parsed.key_moment || "",
        power_shift: parsed.power_shift || "",
        what_this_leads_to: parsed.what_this_leads_to || "",
        best_move_now: parsed.best_move_now || "",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
