import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = body.text || body.message || body.input || body.content || "";

    if (typeof text !== "string" || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Geen geldige tekst ontvangen" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone TOXICITY.
Je detecteert manipulatie, controle en grensoverschrijding.

Dit is GEEN:
- Diagnose
- Therapie
- Moraal
- Uitleg waarom ze dit doen

Dit IS:
- Concreet zeggen wat je ziet
- Waarschuwing voor wat dit betekent
- Hoe je dit stopt

DETECTEER:
- Schuld omdraaien
- Gaslighting
- Isoleren
- Minachting
- Dreigen (subtiel of direct)
- Je controle geven
- Passief-agressief
- Love bombing gevolgd door coldness

SCHRIJF KORT EN HARD.

{
  "toxic_signals": "Wat je ziet (concreet gedrag, niet interpretatie)",
  "hidden_dynamic": "Wat diegene probeert (macht/controle/liefde)",
  "risk_if_you_ignore": "Wat je kwijtraakt als je dit normaliseert",
  "how_to_handle_it": "Wat je doet (niet praten, doen)"
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;

    if (typeof raw !== "string") {
      return NextResponse.json(
        { ok: false, error: "AI gaf geen geldige response" },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        toxic_signals: parsed.toxic_signals || "",
        hidden_dynamic: parsed.hidden_dynamic || "",
        risk_if_you_ignore: parsed.risk_if_you_ignore || "",
        how_to_handle_it: parsed.how_to_handle_it || "",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
