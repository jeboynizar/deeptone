import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { situation } = await req.json();

    if (!situation) {
      return NextResponse.json(
        { ok: false, error: "Situatie ontbreekt" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone STRATEGIE.
Je geeft GEEN therapie.
Je geeft GEEN moraal.
Je kiest ÉÉN beste zet.
je moet gewoon de overhand krijgen in deze situatie.

DENK IN:
- macht
- timing
- informatie
- wie te vroeg beweegt verliest


REGELS:

- Duidelijk
- Menselijk
- Geen empathie-zinnen
- Geen meerdere opties

Situatie:
"${situation}"

SCHRIJF ALLEEN JSON:

{
  "realDynamics": "",
  "hiddenRisk": "",
  "bestMoveNow": "",
  "whatNotToDo": "",
  "timingRule": ""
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
      result: parsed,
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
