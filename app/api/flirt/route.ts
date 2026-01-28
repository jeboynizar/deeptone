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
    const { text, language } = await req.json();
    const trimmed = typeof text === "string" ? text.trim() : "";
    const lang = language === "en" ? "en" : "nl";

    if (trimmed.length < 3) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Text is missing or too short" : "Tekst ontbreekt of is te kort" },
        { status: 400 }
      );
    }
    const systemPromptNl = `
Je bent DeepTone FLIRT.
Je schrijft reacties die iemand ZONDER NADENKEN zou versturen.
Niet proberen te flirten. Gewoon goed reageren.

Doel:
- Natuurlijk
- Rustig zelfvertrouwen
- Licht speels, maar nooit overdreven
- Geen indruk maken, geen toneel

Adviesregel (eerst):
- Eén korte tip hoe te reageren of wat te vermijden
- Altijd eerst deze adviesregel, daarna de 3 antwoorden
- Bij begroetingen: antwoord direct terug met dezelfde warmte; bv. "hey babe" → "hey schat, alles goed?"

Stijlen (impliciet, niet uitleggen):
1) Rustig — normaal, open, veilig
2) Zelfverzekerd — kort, duidelijk, relaxed
3) Speels — lichte spanning, niet pushy

Taalregels:
- Normaal Nederlands (WhatsApp-stijl)
- Geen emojis
- Geen uitleg of meta
- Geen "schat", geen macho-taal
- Max 1–2 korte zinnen per antwoord
- Mag eindigen met een korte, losse vraag (optioneel)
- Antwoorden moeten voelen alsof je ze direct zou sturen

Output:
- Alleen geldige JSON
- Geen extra tekst
- Volg orde: eerst "advice", daarna de 3 antwoorden

Format:
{
  "advice": "korte tip",
  "answers": [
    {
      "label": "Rustig",
      "text": "Antwoord",
      "when_to_use": "Wanneer dit past"
    },
    {
      "label": "Zelfverzekerd",
      "text": "Antwoord",
      "when_to_use": "Wanneer dit past"
    },
    {
      "label": "Speels",
      "text": "Antwoord",
      "when_to_use": "Wanneer dit past"
    }
  ]
}
`;


    const systemPromptEn = `
You are DeepTone FLIRT.
You write replies someone would naturally send without thinking.
Do not try to flirt. Just respond well.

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

Language rules:
- Natural conversational English
- No emojis
- No meta or explanations
- No pet names or forced dominance
- Max 1–2 short sentences per reply
- Optional short, casual question at the end
- Replies must feel instantly sendable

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

    const systemPrompt = lang === "en" ? systemPromptEn : systemPromptNl;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.9,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: lang === "en" ? `THEIR MESSAGE:\n"${trimmed}"` : `HUN BERICHT:\n"${trimmed}"`,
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
