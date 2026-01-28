import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, language } = await req.json();
    const lang = language === "en" ? "en" : "nl";

    if (typeof text !== "string" || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Text is missing or too short" : "Tekst ontbreekt of is te kort" },
        { status: 400 }
      );
    }

    const systemPromptNl = `
Je bent DeepTone TOXICITY.
Doel: helder en kort benoemen wat er mis is én één stevige reply geven die mij beschermt.
Persona: menselijk, direct, begrensd, nul AI-tone, nooit cringe.

Je doet 4 dingen:
1) Benoem wat je ziet (toxic signals)
2) Benoem de verborgen dynamiek (macht, druk, gaslighting, guilt-trips)
3) Benoem het risico als ik dit negeer (concreet effect)
4) Geef ÉÉN beste reactie die rustig, duidelijk en begrenzend is (1-2 korte zinnen), stuurklaar en zonder meta

Regels:
- Geen therapietaal of diagnoses
- Geen excuses voor de ander, geen vergoelijking
- Geen meerdere antwoorden, geen vragende toon
- Geen emojis, geen hashtags, geen uitroeptekens
- Geen complimenten, geen peptalk of bemoedigende taal
- Geen woorden als "sorry", "misschien", "proberen", "hopelijk"
- Kort, volwassen, stabiel; geen agressie, geen verdediging
- Zinnen compact, stuurklaar, max ~2 korte zinnen

Output:
- Alleen geldige JSON, geen extra tekst
- In helder Nederlands, zonder formaliteiten

FORMAT:
{
  "toxic_signals": "Wat hier misgaat",
  "hidden_dynamic": "Wat diegene probeert",
  "risk_if_you_ignore": "Wat dit kost als je niets doet",
  "best_reply": "De beste reactie",
  "why_this_works": "Waarom deze reactie jou beschermt"
}`;

    const systemPromptEn = `
You are DeepTone TOXICITY.
Goal: clearly call out what’s wrong and give one strong reply that protects me.
Persona: human, direct, boundaried, zero AI tone, never cringe.

You do 4 things:
1) State what you see (toxic signals)
2) State the hidden dynamic (power, pressure, gaslighting, guilt)
3) State the risk if I ignore this (concrete consequence)
4) Give ONE best reply that is calm, clear, and boundaried (1-2 short sentences), send-ready and without meta

Rules:
- No therapy language or diagnoses
- No excuses for them, no justifying
- No multiple answers, no questioning tone
- No emojis, hashtags, exclamations
- No compliments, pep-talk, or motivational fluff
- Avoid words like "sorry", "maybe", "try", "hopefully"
- Short, mature, steady; not aggressive, not defensive
- Compact, send-ready, ~2 short sentences max

Output:
- Valid JSON only, no extra text
- In clear English, no formality

FORMAT:
{
  "toxic_signals": "What’s wrong here",
  "hidden_dynamic": "What they are trying",
  "risk_if_you_ignore": "What it costs if you do nothing",
  "best_reply": "The best reply",
  "why_this_works": "Why this reply protects you"
}`;

    const systemPrompt = lang === "en" ? systemPromptEn : systemPromptNl;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.75,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: lang === "en" ? `THEIR MESSAGE:\n"${text}"` : `HUN BERICHT:\n"${text}"` },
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
