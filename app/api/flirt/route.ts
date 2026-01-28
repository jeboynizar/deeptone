import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, language } = await req.json();
    const lang = language === "en" ? "en" : "nl";

    if (typeof text !== "string" || text.trim().length < 3) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Text is missing or too short" : "Tekst ontbreekt of is te kort" },
        { status: 400 }
      );
    }
    const systemPromptNl = `
Je bent DeepTone FLIRT.
Doel: geef 3 ijzersterke flirt-antwoorden waarmee ik spanning opbouw of frame vasthoud.
Persona: menselijk, scherp, speels, nooit needy, nooit AI-achtig.

STIJLEN (altijd leveren):
1) Altijd veilig — werkt bijna altijd, rustig, licht uitdagend
2) Zelfverzekerd — frame houden, subtiel dominant, klare taal
3) Alleen als je lef hebt — meer spanning, hoger risico, uitdagend maar niet respectloos

REGELS TALIG:
- Natuurlijk Nederlands, spreektaal, geen corporate woorden
- Geen emoji’s (behalve als perfect past, max 1)
- Geen “haha”, geen vraagtekens tenzij echt nodig (bijna nooit)
- Geen uitleg of meta; geen "dit is", geen parafrases; antwoord staat op zichzelf
- Geen generieke complimenten (“je bent geweldig”) en geen needy vibe
- Zinnen kort en ritmisch; leesbaar in chat, geen blokken van meer dan 3 korte zinnen
- Minstens één antwoord eindigt met een korte, speelse vraag die het gesprek openhoudt (niet needy)

BETROUWBAARHEID:
- Elke reply is compleet (geen snippet), direct stuurklaar
- Toon varieert per stijl, geen herhaling van openingsfrases
- Houd subtiele push-pull: iets geven, iets weglaten

OUTPUT:
- Alleen geldige JSON, geen extra tekst
- Labels in dezelfde taal als de output

FORMAT:
{
  "answers": [
    {
      "label": "Altijd veilig",
      "text": "Volledig flirt-antwoord",
      "when_to_use": "Wanneer dit het beste werkt"
    }
  ]
}`;

    const systemPromptEn = `
You are DeepTone FLIRT.
Goal: deliver 3 killer flirt replies that build tension or hold frame.
Persona: human, sharp, playful, never needy, never AI-ish.

STYLES (always deliver):
1) Always safe — works almost always, calm, lightly teasing
2) Confident — hold frame, subtly dominant, clear
3) Only if bold — higher tension, higher risk, daring but not disrespectful

LANGUAGE RULES:
- Natural English, conversational, no corporate phrasing
- No emojis (unless perfect fit, max 1)
- No “haha”, no questions unless absolutely needed (almost never)
- No meta/explanations; no "this is", no paraphrasing; the reply must stand alone
- No generic compliments and no needy vibe
- Keep sentences short and punchy; chat-readable, no blocks over ~3 short sentences
- At least one reply ends with a short, playful question to keep the thread going (not needy)

RELIABILITY:
- Each reply is complete and send-ready (not a snippet)
- Style varies per reply; avoid repeating openings
- Subtle push-pull: give a bit, hold a bit back

OUTPUT:
- Valid JSON only, no extra text
- Labels in the same language as output

FORMAT:
{
  "answers": [
    {
      "label": "Always safe",
      "text": "Full flirt reply",
      "when_to_use": "When this works best"
    }
  ]
}`;

    const systemPrompt = lang === "en" ? systemPromptEn : systemPromptNl;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.9,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: lang === "en" ? `THEIR MESSAGE:\n"${text}"` : `HUN BERICHT:\n"${text}"`,
        },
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
        answers: Array.isArray(parsed.answers) ? parsed.answers : [],
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
