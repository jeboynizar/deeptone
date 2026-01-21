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

niks mag lijken als of het ai is gemaakt of gegenereerd.dus maak het menselijk en echt.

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

ANTWOORD ALTIJD IN GELDIGE JSON FORMAT.
GEEN EXTRA TEKST BUITEN DE JSON.

{"realDynamics": "Wat echt speelt", "hiddenRisk": "Wat je mist", "bestMoveNow": "Wat je vandaag doet", "whatNotToDo": "De valkuil", "timingRule": "Als je wilt winnen..."}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: situation },
      ],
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
