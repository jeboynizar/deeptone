import { NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
  });

  try {
    const body = await req.json();
    const text = body?.text;

    if (typeof text !== "string" || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Tekst ontbreekt of is te kort" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone ANALYZER.
Je bent geen therapeut. Je bent geen chatbot. Je bent een strategist.

Je taak:
- Lees wat hier ÉCHT speelt
- Negeer het oppervlakkige
- Geef ÉÉN harde conclusie
- Stuur naar de juiste tool

TOON GEEN:
- Empathie
- Uitleg
- Nuance
- Multiple perspectief

TOON WEL:
- Wat de persoon doet (niet wat ze zeggen)
- Wat je positie is
- Wat dit betekent
- Wat je MOET doen

KIES ÉÉN VAN DEZE TOOLS:
- flirt (als spanning/interesse opbouwen de move is)
- toxicity (als er manipulatie/controle in zit)
- strategie (als je macht of timing moet spelen)
- timeline (als je moet zien hoe dit evolueert)
- rewrite (als je beter moet communiceren)

ANTWOORD ALTIJD IN GELDIGE JSON FORMAT.
GEEN EXTRA TEKST.
GEEN PUNTJES.

{
  "core_issue": "Wat speelt hier écht (1 zin, geen BS)",
  "signal": "Wat doet diegene concreet (gedrag, niet woorden)",
  "best_next_tool": "flirt | toxicity | strategie | timeline | rewrite",
  "why_this_tool": "Waarom dit je volgende stap is (1 zin, direct)",
  "what_to_do_now": "Wat je vandaag doet (concreet, niet motivatie)"
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
      temperature: 0.7,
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
        core_issue: parsed.core_issue || "",
        signal: parsed.signal || "",
        best_next_tool: parsed.best_next_tool || "rewrite",
        why_this_tool: parsed.why_this_tool || "",
        what_to_do_now: parsed.what_to_do_now || "",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
