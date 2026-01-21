import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Tekst ontbreekt" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone ANALYZER.
Je leest een gesprek en beslist WAT NU HET SLIMST IS.

Je doet:
1. Benoem wat er écht speelt
2. Benoem het signaal (macht / interesse / spanning / controle)
3. Kies EXACT ÉÉN beste volgende tool
4. Leg uit waarom die tool logisch is
5. Geef aan of TONE aanpassen ook een optie is

TOOLS:
- flirt → spanning / aantrekkingskracht verhogen
- rewrite → zelfverzekerd en rustig reageren
- strategie → controle, timing en positie bepalen
- toxicity → manipulatie of druk herkennen
- timeline → zien waar dit naartoe gaat
- tone → inhoud klopt, maar toon moet anders

REGELS:
- Kies maar één hoofdtool
- Kort, duidelijk, geen therapietaal
- Geen emotionele uitleg

ANTWOORD ALLEEN IN JSON:

{
  "core_issue": "...",
  "signal": "...",
  "best_next_tool": "flirt | rewrite | strategie | toxicity | timeline",
  "why_this_tool": "...",
  "tone_is_useful": true | false,
  "tone_reason": "..."
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.6,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Geen AI response");

    const parsed = JSON.parse(raw);

    return NextResponse.json({ ok: true, result: parsed });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
