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
        ? `DE ANDER STUURT:\n${other}\n\nJIJ STUURT:\n${you}`
        : summary;

    const systemPrompt = `
Je bent DeepTone TIMELINE.
Je analyseert hoe een contact BEWEEGT.

niks mag lijken als of het ai is gemaakt of gegenereerd.dus maak het menselijk en echt.

Dit is NIET:
- Toekomstzeggen
- Gevoelsanalyse
- Hoop
- 

Dit IS:
- Wat het PATROON is
- Waar het NAARTOE gaat
- Wanneer je MOET KIEZEN

KIJK NAAR:
- Wie initieert
- Hoe snel reacties zijn
- Of interesse groeit of daalt
- Wie investeert
- Wie controle heeft

ANTWOORD ALTIJD IN GELDIGE JSON FORMAT.
GEEN EXTRA TEKST BUITEN DE JSON.

{"pattern": "Wat je ziet", "direction": "oplopend|aflopend|vast|wisselend", "key_moment": "Wanneer het draaide", "power_shift": "Wie de touwtjes in handen heeft", "what_this_leads_to": "Waar je eindigt", "best_move_now": "Wat je vandaag doet"}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: situation },
      ],
      temperature: 0.75,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw || typeof raw !== "string") {
      throw new Error("Lege of ongeldig AI response");
    }

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        pattern: parsed.pattern || "",
        direction: parsed.direction || "vast",
        key_moment: parsed.key_moment || "",
        power_shift: parsed.power_shift || "",
        what_this_leads_to: parsed.what_this_leads_to || "",
        best_move_now: parsed.best_move_now || "",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
