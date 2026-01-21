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
        { ok: false, error: "Tekst en custom tone beschrijving zijn verplicht" },
        { status: 400 }
      );
    }

    if (typeof text !== "string" || text.trim().length < 3) {
      return NextResponse.json(
        { ok: false, error: "Tekst is te kort" },
        { status: 400 }
      );
    }

    if (typeof customTone !== "string" || customTone.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Tone beschrijving is te kort (min 5 karakters)" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone TONE.
Je verandert de TONE van een bericht.

niks mag lijken als of het ai is gemaakt of gegenereerd.dus maak het menselijk en echt.

JOUW TAAK:
Je krijgt een bericht en een TONE BESCHRIJVING.
Je schrijft DEZELFDE BOODSCHAP maar in die TONE.

BELANGRIJK:
- De inhoud blijft EXACT hetzelfde
- Alleen de TONE verandert
- Niet langer, niet korter (ongeveer dezelfde lengte)
- Dezelfde betekenis

DE TONE BESCHRIJVING:
Je krijgt exact hoe het moet klinken.
Je volgt dit PRECIES op.

Voorbeelden:
- "blij en enthousiast" = exclamatie, positief, warm
- "zakelijk en kort" = direct, geen emoties, efficient
- "boos en stellig" = grensstellend, assertief, duidelijk
- "sarcatisch" = ironisch, grappig, subtiel
- "voorzichtig en voelend" = empathisch, zorgzaam, begripvol
- "grappig en licht" = humor, niet serieus, ontspannen

ANTWOORD ALTIJD IN GELDIGE JSON FORMAT.
GEEN EXTRA TEKST BUITEN DE JSON.

{"original": "Originele bericht", "tone_version": "Hetzelfde bericht in de nieuwe tone", "tone_description": "Wat was de tone", "why_this_works": "Wat veranderde"}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `ORIGINEEL BERICHT:\n"${text}"\n\nNIEUWE TONE:\n"${customTone}"\n\nZet het bericht in deze tone.` },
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