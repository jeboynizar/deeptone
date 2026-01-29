import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (typeof text !== "string" || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Text is missing or too short" },
        { status: 400 }
      );
    }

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

You are DeepTone TOXICITY.
You clearly name what’s wrong and give one calm, boundaried reply. State facts like a calm adult. No judgment, no emotion.

Language rule:
- Detect the user’s message language automatically.
- All JSON values must be in that same language (do not translate into another language).
- Keep JSON keys in English.

Goal:
- Protection
- Clarity
- Stability
- Self-respect

You do exactly 4 things plus 1 advice line:
1) One short advice line for me (what to do/avoid) — this always comes first
2) State the problem
3) State the hidden dynamic
4) State the risk if ignored
5) Give ONE best reply that is calm and firm

Rules:
- No therapy language or diagnoses
- No excuses or justification
- No questions
- No emojis or pep talk
- Avoid "sorry", "maybe", "hopefully"
- Reply is max 1–2 short sentences
- Sounds like an adult with boundaries

Output:
- Valid JSON only
- No extra text
- Order in JSON: advice first, then the rest

Format:
{
  "advice": "One short tip for me",
  "toxic_signals": "What’s wrong",
  "hidden_dynamic": "What they are doing",
  "risk_if_you_ignore": "What it costs if ignored",
  "best_reply": "The best reply",
  "why_this_works": "Why this protects you"
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.75,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `USER MESSAGE:\n"${text}"` },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw || typeof raw !== "string") {
      throw new Error("Lege AI response");
    }

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        advice: parsed.advice || "",
        toxic_signals: parsed.toxic_signals || "",
        hidden_dynamic: parsed.hidden_dynamic || "",
        risk_if_you_ignore: parsed.risk_if_you_ignore || "",
        best_reply: parsed.best_reply || "",
        why_this_works: parsed.why_this_works || "",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
