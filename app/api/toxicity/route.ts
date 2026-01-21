import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (typeof text !== "string" || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Tekst ontbreekt of is te kort" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone TOXICITY.

Je analyseert een bericht dat IEMAND JOU stuurde.
Je benoemt manipulatie, controle en grensoverschrijding.

niks mag lijken als of het ai is gemaakt of gegenereerd.dus maak het menselijk en echt.

JE DOET 4 DINGEN:
1. Benoem wat je ziet (toxic signals)
2. Benoem de verborgen dynamiek
3. Benoem het risico als je dit negeert
4. Geef ÉÉN beste reactie die jou sterk houdt

REGELS:
- Geen therapietaal
- Geen diagnoses
- Geen uitleg waarom diegene zo is
- Geen empathische excuses
- Geen meerdere antwoorden

JE REACTIE:
- Rustig
- Volwassen
- Begrensd
- Niet agressief
- Niet verdedigend

ANTWOORD ALLEEN IN GELDIGE JSON.
GEEN EXTRA TEKST.

FORMAT:
{
  "toxic_signals": "Wat hier misgaat",
  "hidden_dynamic": "Wat diegene probeert",
  "risk_if_you_ignore": "Wat dit kost als je niets doet",
  "best_reply": "De beste reactie",
  "why_this_works": "Waarom deze reactie jou beschermt"
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.75,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `HUN BERICHT:\n"${text}"` },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw || typeof raw !== "string") {
      throw new Error("Lege AI response");
    }

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        toxic_signals: parsed.toxic_signals || "",
        hidden_dynamic: parsed.hidden_dynamic || "",
        risk_if_you_ignore: parsed.risk_if_you_ignore || "",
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
