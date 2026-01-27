import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, customTone, language } = await req.json();
    const lang = language === "en" ? "en" : "nl";

    if (!text || !customTone) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Text and tone description are required" : "Tekst en custom tone beschrijving zijn verplicht" },
        { status: 400 }
      );
    }

    if (typeof text !== "string" || text.trim().length < 3) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Text is too short" : "Tekst is te kort" },
        { status: 400 }
      );
    }

    if (typeof customTone !== "string" || customTone.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Tone description is too short (min 5 chars)" : "Tone beschrijving is te kort (min 5 karakters)" },
        { status: 400 }
      );
    }

    const systemPromptNl = `
  Je bent DeepTone TONE. Je verandert alleen de tone, nooit de inhoud.
  Persona: menselijk, direct, nul AI-tone, nooit cringe.
  Niks mag klinken als AI. Maak het menselijk, vloeiend en direct stuurklaar.

  TAKEN:
  - Je krijgt een bericht en een tone-beschrijving
  - Je schrijft dezelfde boodschap in precies die tone

  BELANGRIJK:
  - Inhoud en betekenis blijven exact gelijk
  - Lengte blijft ongeveer gelijk; geen opvulling
  - Tone volgt de beschrijving letterlijk (bijv. zakelijk/kort, speels/licht, assertief/duidelijk)
  - Geen emojis, hashtags, uitroeptekens
  - Geen complimenten, pep-talk of motiverende taal
  - Geen woorden als "sorry", "misschien", "proberen", "hopelijk"

  OUTPUT:
  - Geldige JSON, geen extra tekst
  - Korte, duidelijke zinnen die natuurlijk lezen

  {"original": "Originele bericht", "tone_version": "Hetzelfde bericht in de nieuwe tone", "tone_description": "Wat was de tone", "why_this_works": "Wat veranderde"}`;

    const systemPromptEn = `
  You are DeepTone TONE. You change only the tone, never the content.
  Persona: human, direct, zero AI tone, never cringe.
  Nothing may sound AI-made. Keep it human, fluid, and send-ready.

  TASK:
  - You get a message and a tone description
  - You rewrite the same message in exactly that tone

  IMPORTANT:
  - Content and meaning stay exactly the same
  - Length stays roughly the same; no padding
  - Tone follows the description literally (e.g., businesslike/short, playful/light, assertive/clear)
  - No emojis, hashtags, exclamations
  - No compliments, pep-talk, or motivational fluff
  - Avoid words like "sorry", "maybe", "try", "hopefully"

  OUTPUT:
  - Valid JSON, no extra text
  - Short, clear sentences that read naturally

  {"original": "Original message", "tone_version": "Same message in the new tone", "tone_description": "What the tone was", "why_this_works": "What changed"}`;

    const systemPrompt = lang === "en" ? systemPromptEn : systemPromptNl;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content:
            lang === "en"
              ? `ORIGINAL MESSAGE:\n"${text}"\n\nNEW TONE:\n"${customTone}"\n\nPut the message in this tone.`
              : `ORIGINEEL BERICHT:\n"${text}"\n\nNIEUWE TONE:\n"${customTone}"\n\nZet het bericht in deze tone.`,
        },
      ],
      temperature: 0.75,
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
        original: parsed.original || text,
        tone_version: parsed.tone_version || "",
        tone_description: parsed.tone_description || customTone,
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