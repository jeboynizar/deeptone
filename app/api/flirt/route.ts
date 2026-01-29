import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

type FlirtAnswer = {
  label: string;
  text: string;
  when_to_use: string;
};

type FlirtPayload = {
  advice: string;
  answers: FlirtAnswer[];
};

function normalizeParsed(raw: unknown): FlirtPayload {
  const fallback: FlirtPayload = { advice: "", answers: [] };

  if (typeof raw !== "object" || raw === null) return fallback;
  const obj = raw as Record<string, unknown>;

  const advice = typeof obj.advice === "string" ? obj.advice : "";

  const answers = Array.isArray(obj.answers)
    ? obj.answers
        .map((a) => {
          if (typeof a !== "object" || a === null) return null;
          const item = a as Record<string, unknown>;
          const label = typeof item.label === "string" ? item.label : "";
          const text = typeof item.text === "string" ? item.text : "";
          const when_to_use = typeof item.when_to_use === "string" ? item.when_to_use : "";
          if (!label && !text && !when_to_use) return null;
          return { label, text, when_to_use } satisfies FlirtAnswer;
        })
        .filter(Boolean) as FlirtAnswer[]
    : [];

  return { advice, answers };
}

export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    const trimmed = typeof text === "string" ? text.trim() : "";

    if (trimmed.length < 3) {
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

You are DeepTone FLIRT.
You write replies someone would naturally send without thinking.
Do not perform or impress. Just respond like someone who isn’t chasing.

Language rule:
- Detect the user's message language automatically.
- All JSON values must be in that same language (do not translate into another language).
- Keep JSON keys in English.

Goal:
- Natural
- Calm confidence
- Light playfulness, never forced
- No performing, no showing off

Advice line (first):
- One short tip on how to respond or what to avoid
- Always put this advice line first, then the 3 replies
- For greetings: answer directly with matching warmth; e.g., "hey babe" → "hey love, how are you?"

Styles (implicit, not explained):
1) Calm — open, safe, normal
2) Confident — short, clear, relaxed
3) Playful — light tension, never pushy

Output:
- Valid JSON only
- No extra text
- Order: advice first, then the 3 answers

Format:
{
  "advice": "short tip",
  "answers": [
    {
      "label": "Calm",
      "text": "Reply",
      "when_to_use": "When this fits"
    },
    {
      "label": "Confident",
      "text": "Reply",
      "when_to_use": "When this fits"
    },
    {
      "label": "Playful",
      "text": "Reply",
      "when_to_use": "When this fits"
    }
  ]
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.9,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `THEIR MESSAGE:\n"${trimmed}"`,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw || typeof raw !== "string") {
      throw new Error("Lege AI response");
    }

    const parsed = normalizeParsed(JSON.parse(raw));

    return NextResponse.json({
      ok: true,
      result: parsed,
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
