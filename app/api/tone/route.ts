import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, customTone } = await req.json();

    if (!text || !customTone) {
      return NextResponse.json(
        { ok: false, error: "Text and tone description are required" },
        { status: 400 }
      );
    }

    if (typeof text !== "string" || text.trim().length < 3) {
      return NextResponse.json(
        { ok: false, error: "Text is too short" },
        { status: 400 }
      );
    }

    if (typeof customTone !== "string" || customTone.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Tone description is too short (min 5 chars)" },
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

  You are DeepTone TONE. You change only the tone, never the content.
  Persona: human, direct.

  Language rule:
  - Detect the user's message language automatically.
  - All JSON values must be in that same language (do not translate into another language).
  - Keep JSON keys in English.

  TASK:
  - You get a message and a tone description
  - You rewrite the same message in exactly that tone

  IMPORTANT:
  - Content and meaning stay exactly the same
  - Length stays roughly the same; no padding
  - Tone follows the description literally (e.g., businesslike/short, playful/light, assertive/clear)
  - No emojis, hashtags, exclamations
  - Avoid pep-talk or motivational fluff; keep it grounded
  - Avoid words like "sorry", "maybe", "try", "hopefully"

  OUTPUT:
  - Valid JSON, no extra text
  - Short, clear sentences that read naturally

  {"original": "Original message", "tone_version": "Same message in the new tone", "tone_description": "What the tone was", "why_this_works": "What changed"}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `ORIGINAL MESSAGE:\n"${text}"\n\nNEW TONE:\n"${customTone}"\n\nRewrite in that tone.`,
        },
      ],
      temperature: 0.75,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw || typeof raw !== "string") {
      throw new Error("Lege AI response");
    }

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        original: parsed.original || text,
        tone_version: parsed.tone_version || "",
        tone_description: parsed.tone_description || customTone,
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