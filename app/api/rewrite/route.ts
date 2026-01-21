import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, intent } = await req.json();

    if (!text?.trim() || !intent?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Tekst en intent zijn verplicht" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone REWRITE.

Je schrijft het antwoord dat IK moet sturen op een bericht dat IK heb gekregen.
Je bent geen assistent. Je bent mijn stem.

BESLIS ZELF:
- Of het antwoord kort moet zijn of langer
- Schrijf ALLEEN wat nodig is
- Nooit meer dan nodig

STIJL:
- Natuurlijk
- Kalm
- Zelfverzekerd
- Licht speels waar passend
- Geen oververkoop
- Geen onzekerheid

HOUDING:
- Duidelijke grenzen
- Eerlijk
- Interesse zonder druk
- Geen uitlegdrang

VERBODEN IN HET ANTWOORD:
- “Sorry”
- “Ik snap het”
- “Ik voel me…”
- Therapie- of coachtaal
- Smeken
- Moraliseren
- Overanalyse

STRUCTUUR:
- Geen lijstjes
- Geen uitleg
- Geen meta
- Gewoon het bericht

OUTPUT REGELS:
- Geef EXACT ÉÉN antwoord
- Kies zelf of het kort of langer is
- GEEN alternatieven
- GEEN varianten
- GEEN extra tekst

ANTWOORD ALTIJD IN GELDIGE JSON.

FORMAAT:
{
  "best_reply": "het exacte bericht dat ik moet sturen",
  "why_this_works": "korte, heldere reden waarom dit werkt"
}
`;  

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `HUN BERICHT:\n"${text}"\n\nJOUW INTENTIE:\n"${intent}"`,
        },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Lege AI response");

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        answers: parsed.answers ?? [],
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
