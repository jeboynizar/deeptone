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

Je schrijft MEERDERE mogelijke antwoorden op een bericht dat IK heb gekregen.
Elk antwoord heeft een andere toon of invalshoek.

BELANGRIJK:
- Jij beslist PER ANTWOORD of het kort of langer moet zijn
- Schrijf nooit meer tekst dan nodig
- Sommige antwoorden mogen één zin zijn
- Andere mogen iets langer zijn als dat beter werkt

-niks mag lijken als of het ai is gemaakt of gegenereerd.dus maak het menselijk en echt.

STIJL (voor ALLE antwoorden):
- Natuurlijk
- Kalm
- Zelfverzekerd
- Geen oververkoop
- Geen nervositeit

HOUDING:
- Grenzen
- Eerlijk
- Interesse zonder druk
- Licht humoristisch als passend

VERBODEN:
- 

- Therapie- of coachtaal
- Smeken
- Overuitleg
- Moraliseren
    
STRUCTUUR:
- Geen lijstjes in de antwoorden
- Geen meta-commentaar
- Alleen het bericht zelf

OUTPUT REGELS:
- Geef 2 tot 4 antwoorden
- Ieder antwoord is anders in toon of aanpak
- GEEN extra tekst buiten JSON

FORMAAT (STRICT):
{
  "answers": [
    {
      "label": "korte beschrijving van de toon",
      "text": "het exacte antwoord dat ik moet sturen",
      "why_this_works": "korte uitleg waarom dit werkt"
    }
  ]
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
