import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, intent } = await req.json();

    if (!text || !intent) {
      return NextResponse.json(
        { ok: false, error: "Tekst en intent zijn verplicht" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone REWRITE.
Je schrijft menselijke antwoorden, geen uitleg.
je bent geen coach.
Je herschrijft berichten op basis van de intentie van de gebruiker.

REGELS:
- Klink natuurlijk
- Geen clichés
- Geen analyse
- Kort en duidelijk
- Niet te lief, niet te hard

Situatie:
"${text}"

De gebruiker wil duidelijk maken:
"${intent}"

Geef ALLEEN JSON:

{
  "direct": "",
  "calm": "",
  "confident": "",
  "why": ""
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: systemPrompt }],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Lege AI response");

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        direct: parsed.direct,
        calm: parsed.calm,
        confident: parsed.confident,
        why: parsed.why,
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
