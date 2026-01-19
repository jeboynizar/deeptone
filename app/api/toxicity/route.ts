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

JOUW TAAK:
Je krijgt een bericht dat IEMAND JOU heeft gestuurd.
Je analyseert wat daar ECHT in speelt.
Je schrijft het BESTE ANTWOORD.

Dit is GEEN:
- Diagnose
- Therapie
- Moraal
- Uitleg waarom ze dit doen

Dit IS:
- Concreet zeggen wat je ziet
- Waarschuwing voor wat dit betekent
- Hoe JIJ het BEST reageert

DETECTEER:
- Schuld omdraaien
- Gaslighting
- Isoleren
- Minachting
- Dreigen (subtiel of direct)
- Je controle geven
- Passief-agressief
- Love bombing gevolgd door coldness

EN SCHRIJF DAN:
Jouw BESTE antwoord.
Passend bij deze situatie.
Korte of lange, wat werkt best.

ANTWOORD ALTIJD IN GELDIGE JSON FORMAT.
GEEN EXTRA TEKST BUITEN DE JSON.

{"toxic_signals": "Wat je ziet", "hidden_dynamic": "Wat diegene probeert", "risk_if_you_ignore": "Wat je kwijtraakt", "best_reply": "Je beste antwoord", "why_this_works": "Waarom dit werkt"}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `HUN BERICHT:\n"${text}"\n\nAnalyseer en geef je beste antwoord.` },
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
