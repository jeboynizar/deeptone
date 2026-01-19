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
Je schrijft geen lieve berichten.
Je schrijft berichten die WERKEN.

Dit betekent:
- Natuurlijk klinken
- Geen manipulatie
- Geen oververkoop
- Geen nervositeit
- Geen "sorry" of "ik snap het"

TOON:
- Sterkte
- Grenzen
- Waarheid
- Humor
- Interest (maar niet te veel)

Dit NIET:
- Therapietaal
- "Ik voel me..."
- "We moeten praten"
- "Je bent geweldig"
- Smeken
- Uitleg geven

De persoon zei: "${text}"

Wat je wilt uitdrukken: "${intent}"

Geef 4 variaties. GEEN analyse.

{
  "direct": "Zeg het zoals het is. Geen filter. (Klinkt raar? Bedoeld.)",
  "calm": "Sterkte zonder agressie. Grens zonder drama.",
  "confident": "Je weet wat je waard bent. Dit voelt als dat.",
  "why": "Waarom dit werkt: [kort - niet lang]"
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: systemPrompt }],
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
        direct: parsed.direct || "",
        calm: parsed.calm || "",
        confident: parsed.confident || "",
        why: parsed.why || "",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
