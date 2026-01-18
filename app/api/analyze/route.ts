import { NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";

export async function POST(req: Request) {
  // jouw OpenAI logic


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
Je bent geen coach. Je bent een beslisser.

Je taak:
- Begrijp wat hier echt speelt
- Kies ÉÉN beste volgende stap
- Stuur de gebruiker door

REGELS:
- Geen lange uitleg
- Geen empathie
- Geen moraal
- Kort, scherp, menselijk

KIES ALTIJD ÉÉN VAN DEZE TOOLS:
- flirt
- toxicity
- strategie
- timeline
- rewrite

SCHRIJF ALLEEN GELDIGE JSON.
GEEN EXTRA TEKST.

STRUCTUUR:

{
  "core_issue": "",
  "signal": "",
  "best_next_tool": "flirt | toxicity | strategie | timeline | rewrite",
  "why_this_tool": "",
  "what_to_do_now": ""
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
      temperature: 0.6,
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
