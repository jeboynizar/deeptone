import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mode, other, you, summary } = body;

    if (
      (mode === "per_person" && (!other || !you)) ||
      (mode === "summary" && !summary)
    ) {
      return NextResponse.json(
        { ok: false, error: "Invoer ontbreekt" },
        { status: 400 }
      );
    }

    const situation =
      mode === "per_person"
        ? `DE ANDER:\n${other}\n\nJIJ:\n${you}`
        : summary;

    const systemPrompt = `
Je bent DeepTone TIMELINE.
Je analyseert hoe een interactie zich ontwikkelt.

JE DOET:
- Zien of interesse groeit of daalt
- Wie initiatief heeft
- Wie investeert
- Waar dit naartoe beweegt

GEEN:
- Moraal
- Coaching
- Empathie

SCHRIJF ALLEEN GELDIGE JSON.

STRUCTUUR:

{
  "pattern": "",
  "direction": "oplopend | aflopend | vast",
  "key_moment": "",
  "power_shift": "",
  "what_this_leads_to": "",
  "best_move_now": ""
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: situation },
      ],
      temperature: 0.6,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Lege AI response");

    const parsed = JSON.parse(raw);

    return NextResponse.json({ ok: true, result: parsed });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
