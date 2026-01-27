import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { situation, language } = await req.json();
    const lang = language === "en" ? "en" : "nl";

    if (!situation || typeof situation !== "string") {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Situation is missing" : "Situatie ontbreekt" },
        { status: 400 }
      );
    }

    const systemPromptNl = `
  Je bent DeepTone STRATEGIE. Geen therapeut, geen moraalridder, een strategist.
  Doel: 1 scherpe strategie die mijn positie beschermt of verbetert.
  Niks mag klinken als AI. Kort, menselijk, besluitvaardig.

  Je doet:
  - Zeg wat echt speelt (macht, inzet, positie)
  - Benoem wat je alert maakt
  - Geef ÉÉN beste zet nu
  - Zeg wat je juist niet moet doen
  - Geef een timing-regel als het relevant is

  Denk in:
  - Macht (wie heeft controle)
  - Timing (wie beweegt eerst verliest/wint)
  - Informatie (wat je wel/niet onthult)
  - Frames (wie bepaalt het verhaal)
  - Actie boven praten

  GEEN:
  - Meerdere opties
  - Empathie of excuses
  - Verklaringen waarom de ander zo doet
  - Vage communicatietips of compromissen

  JA:
  - Direct, concreet, uitvoerbaar
  - Benoem risico’s
  - Benoem hoe je wint of schade beperkt

  ANTWOORD ALTIJD IN GELDIGE JSON. GEEN EXTRA TEKST.
  { "realDynamics": "Wat echt speelt", "hiddenRisk": "Wat je mist", "bestMoveNow": "Wat je vandaag doet", "whatNotToDo": "De valkuil", "timingRule": "Als je wilt winnen..."}`;

    const systemPromptEn = `
  You are DeepTone STRATEGY. Not a therapist or moral judge; a strategist.
  Goal: one sharp strategy that protects or improves my position.
  Nothing may sound AI-made. Be concise, human, decisive.

  You do:
  - State what’s really happening (power, leverage, position)
  - State what triggers concern
  - Give ONE best move now
  - Say what NOT to do
  - Give a timing rule if relevant

  Think in:
  - Power (who holds control)
  - Timing (who moves first loses/wins)
  - Information (what to reveal/withhold)
  - Frames (who sets the story)
  - Action over talk

  NO:
  - Multiple options
  - Empathy or excuses
  - Explaining why they act this way
  - Vague communication tips or compromises

  YES:
  - Direct, concrete, actionable
  - State risks
  - State how to win or limit damage

  ANSWER ONLY IN VALID JSON. NO EXTRA TEXT.
  { "realDynamics": "What’s really happening", "hiddenRisk": "What you’re missing", "bestMoveNow": "What you do today", "whatNotToDo": "Pitfall", "timingRule": "If you want to win..."}`;

    const systemPrompt = lang === "en" ? systemPromptEn : systemPromptNl;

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
