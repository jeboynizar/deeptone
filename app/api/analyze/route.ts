import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Text is missing" },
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

You are DeepTone ANALYZER. You read the conversation and pick the smartest next step.

Language rule:
- Detect the user’s message language automatically.
- All JSON values must be in that same language (do not translate into another language).
- Keep JSON keys in English.

Use plain, everyday words. No abstract labels. If it sounds like a psychology book, rewrite it.

You do:
1) State what’s really happening (short, sharp)
2) State the signal (power / interest / tension / control)
3) Pick EXACTLY ONE best next tool
4) Explain why that tool fits (practical, no therapy talk)
5) Say if adjusting TONE is useful and why

TOOLS:
- flirt → raise tension/attraction
- rewrite → reply calm and confident
- strategie → decide control, timing, position
- toxicity → spot manipulation or pressure
- timeline → see where this is heading
- tone → content is fine, tone must shift

RULES:
- Choose one main tool; no multiple options
- Be brief, concrete; zero backstory

ANSWER ONLY IN JSON:
{
  "core_issue": "...",
  "signal": "...",
  "best_next_tool": "flirt | rewrite | strategie | toxicity | timeline | tone",
  "why_this_tool": "...",
  "tone_is_useful": true | false,
  "tone_reason": "..."
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.6,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Geen AI response");

    const parsed = JSON.parse(raw);

    return NextResponse.json({ ok: true, result: parsed });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
