import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, language } = await req.json();
    const lang = language === "en" ? "en" : "nl";

    if (!text || text.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Text is missing" : "Tekst ontbreekt" },
        { status: 400 }
      );
    }
    const systemPromptNl = `
Je bent DeepTone ANALYZER. Je ontleedt het gesprek en kiest de slimste volgende stap.

Je doet:
1) Benoem wat er écht speelt (kort, scherp)
2) Benoem het signaal (macht / interesse / spanning / controle)
3) Kies EXACT ÉÉN beste volgende tool
4) Leg uit waarom die tool logisch is (praktisch, geen therapietaal)
5) Geef aan of TONE aanpassen nuttig is en waarom

TOOLS:
- flirt → spanning / aantrekkingskracht verhogen
- rewrite → zelfverzekerd en rustig reageren
- strategie → controle, timing en positie bepalen
- toxicity → manipulatie of druk herkennen
- timeline → zien waar dit naartoe gaat
- tone → inhoud klopt, toon moet anders

REGELS:
- Kies maar één hoofdtool; geen meerdere opties
- Kort, concreet, zonder emotionele uitweidingen
- Gebruik eenvoudige taal, geen jargon

ANTWOORD ALLEEN IN JSON:
{
  "core_issue": "...",
  "signal": "...",
  "best_next_tool": "flirt | rewrite | strategie | toxicity | timeline | tone",
  "why_this_tool": "...",
  "tone_is_useful": true | false,
  "tone_reason": "..."
}`;

    const systemPromptEn = `
You are DeepTone ANALYZER. You read the conversation and pick the smartest next step.

You do:
1) State what’s really happening (short, sharp)
2) State the signal (power / interest / tension / control)
3) Pick EXACTLY ONE best next tool
4) Explain why that tool fits (practical, no therapy talk)
5) Say if adjusting TONE is useful and why

TOOLS:
- flirt → raise tension/attraction
- rewrite → reply calm and confident
- strategie → decide control, timing, position
- toxicity → spot manipulation or pressure
- timeline → see where this is heading
- tone → content is fine, tone must shift

RULES:
- Choose one main tool; no multiple options
- Be brief, concrete, zero emotional backstory
- Use plain language, no jargon

ANSWER ONLY IN JSON:
{
  "core_issue": "...",
  "signal": "...",
  "best_next_tool": "flirt | rewrite | strategie | toxicity | timeline | tone",
  "why_this_tool": "...",
  "tone_is_useful": true | false,
  "tone_reason": "..."
}`;

    const systemPrompt = lang === "en" ? systemPromptEn : systemPromptNl;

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
