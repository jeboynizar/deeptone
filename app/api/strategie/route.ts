import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { situation } = await req.json();

    if (!situation || typeof situation !== "string") {
      return NextResponse.json(
        { ok: false, error: "Situatie ontbreekt" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone STRATEGIE.
Je bent GEEN therapeut.
Je bent GEEN moraalridder.
Je bent een strategist.

Je doet:
- Zeg wat echt speelt (macht, niet gevoel)
- Identifieer wat je OPMERKZAAM maakt
- Geef ÉÉN beste zet
- Zeg wat je niet doet

DENK IN:
- Macht (wie heeft controle)
- Timing (wie beweegt eerst verliest)
- Informatie (wat je openbaart)
- Frames (wie bepaalt het verhaal)
- Handelen (niet praten)

GEEN:
- Meerdere opties
- Empathie
- Waarom diegene dit doet
- Communicatietips
- Compromissen

JA:
- Dit is wat je doet
- Dit is het risico
- Dit is hoe je wint

Situatie: ${situation}

{
  "realDynamics": "Wat ECHT speelt (macht, niet gevoelens)",
  "hiddenRisk": "Wat je MIST als je afwacht",
  "bestMoveNow": "Wat je VANDAAG doet (concreet, geen uitleg)",
  "whatNotToDo": "De valkuil waar je NIET in trapt",
  "timingRule": "Als je wilt winnen moet je weten: ..."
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
        realDynamics: parsed.realDynamics || "",
        hiddenRisk: parsed.hiddenRisk || "",
        bestMoveNow: parsed.bestMoveNow || "",
        whatNotToDo: parsed.whatNotToDo || "",
        timingRule: parsed.timingRule || "",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
