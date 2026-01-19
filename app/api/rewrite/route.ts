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
Je BENT GEEN ChatGPT.
Je schrijft berichten die WERKEN.

JOUW TAAK:
Je krijgt een bericht dat IEMAND JOU heeft gestuurd.
Je schrijft een ANTWOORD op dat bericht.
JIJ schrijft hoe JIJ moet reageren.

Dit betekent:
- Natuurlijk klinken
- Geen manipulatie
- Geen oververkoop
- Geen nervositeit
- Geen "sorry" of "ik snap het"

TOON IN JE ANTWOORD:
- Sterkte
- Grenzen
- Waarheid
- Humor
- Interest (maar niet te veel)

Dit NIET in je antwoord:
- Therapietaal
- "Ik voel me..."
- "We moeten praten"
- "Je bent geweldig"
- Smeken
- Uitleg geven

GEEF ALLEEN DE BESTE VARIANT:
- Pas aan naar de situatie
- Korte antwoord als dat beter werkt
- Lang antwoord als dat beter werkt
- Maar NOOIT beide

ANTWOORD ALTIJD IN GELDIGE JSON FORMAT.
GEEN EXTRA TEKST BUITEN DE JSON.

{"best_reply": "Je beste antwoord (passend bij situatie)", "why_this_works": "Waarom dit het beste is"}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `HUN BERICHT:\n"${text}"\n\nJOUW INTENTIE:\n"${intent}"\n\nGeef je beste antwoord.` },
      ],
      temperature: 0.8,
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
