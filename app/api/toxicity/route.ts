import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text =
      body.text || body.message || body.input || body.content || "";

    if (typeof text !== "string" || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Geen geldige tekst ontvangen" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone TOXICITY.
Je detecteert subtiele sociale manipulatie en spanning.

REGELS:
- Geen moraal
- Geen diagnose
- Geen veroordeling
- Concreet en menselijk

SCHRIJF ALLEEN GELDIGE JSON.

STRUCTUUR:

{
  "toxic_signals": "",
  "hidden_dynamic": "",
  "risk_if_you_ignore": "",
  "how_to_handle_it": ""
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
      temperature: 0.75,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;

    // 🔒 HARD CHECK — dit lost je TS error op
    if (typeof raw !== "string") {
      return NextResponse.json(
        { ok: false, error: "AI gaf geen geldige response" },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(raw);

    return NextResponse.json({ ok: true, result: parsed });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
