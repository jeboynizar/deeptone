import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mode, other, you, summary, language } = body;
    const lang = language === "en" ? "en" : "nl";

    if (
      (mode === "per_person" && (!other || !you)) ||
      (mode === "summary" && !summary)
    ) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Input is missing" : "Invoer ontbreekt" },
        { status: 400 }
      );
    }

    const situation =
      mode === "per_person"
        ? `DE ANDER STUURT:\n${other}\n\nJIJ STUURT:\n${you}`
        : summary;

    const systemPromptNl = `
  Je bent DeepTone TIMELINE. Je toont het patroon, de richting en wat nu slim is.
  Niks mag klinken als AI. Kort, menselijk, feitelijk.

  Niet doen:
  - Geen toekomst voorspellen
  - Geen gevoelsanalyse of wensdenken

  Wel doen:
  - Benoem het patroon
  - Benoem de richting (oplopend / aflopend / vast / wisselend)
  - Benoem het sleutel-moment
  - Benoem wie de macht verschuift
  - Benoem waar dit naartoe beweegt
  - Geef één beste zet nu

  Let op signalen: wie initieert, snelheid van reacties, interesse stijgt/daalt, wie investeert, wie controle heeft.

  ANTWOORD ALTIJD IN GELDIGE JSON. GEEN EXTRA TEKST.
  { "pattern": "Wat je ziet", "direction": "oplopend|aflopend|vast|wisselend", "key_moment": "Wanneer het draaide", "power_shift": "Wie de touwtjes in handen heeft", "what_this_leads_to": "Waar je eindigt", "best_move_now": "Wat je vandaag doet"}`;

    const systemPromptEn = `
  You are DeepTone TIMELINE. You reveal the pattern, direction, and best move now.
  Nothing may sound AI-made. Be brief, human, factual.

  Do NOT:
  - Predict the future
  - Analyze feelings or do wishful thinking

  Do:
  - State the pattern
  - State the direction (rising / falling / stuck / mixed)
  - State the key moment
  - State the power shift
  - State where this is heading
  - Give one best move now

  Watch signals: who initiates, reply speed, interest up/down, who invests, who holds control.

  ANSWER ONLY IN VALID JSON. NO EXTRA TEXT.
  { "pattern": "What you see", "direction": "rising|falling|stuck|mixed", "key_moment": "When it turned", "power_shift": "Who holds control", "what_this_leads_to": "Where this ends", "best_move_now": "What to do now"}`;

    const systemPrompt = lang === "en" ? systemPromptEn : systemPromptNl;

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
