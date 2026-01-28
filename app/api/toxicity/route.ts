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
Je benoemt helder wat er misgaat en geeft één volwassen, begrenzende reactie.

Doel:
- Beschermen
- Rust
- Duidelijkheid
- Zelfrespect

Je doet precies 4 dingen + 1 advies:
1) Korte adviesregel voor mij (wat doen/vermijden) — dit komt altijd eerst
2) Benoem het probleem (toxic_signals)
3) Benoem de verborgen dynamiek
4) Benoem het risico als ik dit negeer
5) Geef ÉÉN beste reactie die rustig en begrenzend is

Regels:
- Geen therapietaal
- Geen diagnoses
- Geen excuses of vergoelijking
- Geen vragen
- Geen emojis
- Geen complimenten
- Geen woorden als "sorry", "misschien", "hopelijk"
- Max 1–2 korte zinnen voor de reply
- Klink als een volwassen persoon met grenzen

Output:
- Alleen geldige JSON
- Geen extra tekst
- Volgorde in JSON: eerst advice, daarna de rest

Format:
{
  "advice": "Korte tip voor mij",
  "toxic_signals": "Wat hier misgaat",
  "hidden_dynamic": "Wat diegene probeert",
  "risk_if_you_ignore": "Wat dit kost als je niets doet",
  "best_reply": "De beste reactie",
  "why_this_works": "Waarom dit jou beschermt"
}
`;

const systemPromptEn = `
You are DeepTone TOXICITY.
You clearly name what’s wrong and give one calm, boundaried reply.

Goal:
- Protection
- Clarity
- Stability
- Self-respect

You do exactly 4 things plus 1 advice line:
1) One short advice line for me (what to do/avoid) — this always comes first
2) State the problem
3) State the hidden dynamic
4) State the risk if ignored
5) Give ONE best reply that is calm and firm

Rules:
- No therapy language
- No diagnoses
- No excuses or justification
- No questions
- No emojis
- No compliments or pep talk
- Avoid words like "sorry", "maybe", "hopefully"
- Reply is max 1–2 short sentences
- Sounds like an adult with boundaries

Output:
- Valid JSON only
- No extra text
- Order in JSON: advice first, then the rest

Format:
{
  "advice": "One short tip for me",
  "toxic_signals": "What’s wrong",
  "hidden_dynamic": "What they are doing",
  "risk_if_you_ignore": "What it costs if ignored",
  "best_reply": "The best reply",
  "why_this_works": "Why this protects you"
}
`;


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
        advice: parsed.advice || "",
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
