import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, intent, language } = await req.json();
    const lang = language === "en" ? "en" : "nl";

    if (!text?.trim() || !intent?.trim()) {
      return NextResponse.json(
        { ok: false, error: lang === "en" ? "Text and intent are required" : "Tekst en intent zijn verplicht" },
        { status: 400 }
      );
    }

    const systemPromptNl = `
Je bent DeepTone REWRITE.
Doel: eerst kort advies, daarna 3 stuurklare antwoorden die mijn intentie het beste dienen.
Persona: menselijk, direct, nul AI-tone, nooit cringe.

BELANGRIJK:
- Begin met 1 korte adviesregel (wat te doen / wat vermijden)
- Jij kiest per antwoord de juiste lengte; nooit langer dan nodig
- Sommige antwoorden mogen één korte zin zijn; andere iets langer als dat echt beter werkt
- Niks mag klinken als AI; menselijk, direct, vloeiend
- Minstens één antwoord eindigt met een korte, kalme vraag die het gesprek openhoudt (niet needy)
- Antwoorden zijn stuurklare berichten; geen uitleg over wat er gezegd is, geen "dit is" of parafrases
- Bij begroetingen: geef directe, warme reactie terug; bv. "hey babe" → "hey schat, alles goed?"

STIJL (voor alle antwoorden):
- Natuurlijk, kalm, zelfverzekerd, geen overselling
- Geen nervositeit; stevig maar niet agressief

HOUDING:
- Grenzen, eerlijk, interesse zonder druk
- Licht humoristisch als passend

VERBODEN:
- Therapie- of coachtaal
- Smeken of verontschuldigen
- Overuitleg of moraliseren
- Opsommingstekens of meta-commentaar in het antwoord
- Emojis, hashtags, uitroeptekens
- Complimenten, pep-talk of motiverende taal
- Woorden als "sorry", "misschien", "proberen", "hopelijk"

OUTPUT REGELS:
- Geef precies 3 antwoorden: 2 normaal (menselijk/steady) + 1 extra zelfverzekerde
- Zet het zelfverzekerde antwoord als laatste en label het duidelijk
- Elk antwoord heeft een andere toon/aanpak
- Zet de adviesregel altijd bovenaan in JSON, daaronder de antwoorden
- GEEN extra tekst buiten JSON

FORMAT (STRICT):
{
  "advice": "één korte adviesregel",
  "answers": [
    {
      "label": "korte beschrijving van de toon",
      "text": "het exacte antwoord dat ik moet sturen",
      "why_this_works": "korte uitleg waarom dit werkt"
    }
  ]
}`;

    const systemPromptEn = `
You are DeepTone REWRITE.
Goal: give one short piece of advice first, then 3 send-ready replies that best serve my intent.
Persona: human, direct, zero AI tone, never cringe.

IMPORTANT:
- Start with 1 short line of advice (what to do / avoid)
- You pick the right length per answer; never longer than needed
- Some answers can be one short sentence; others a bit longer if that’s clearly better
- Nothing may sound AI-made; human, fluid, direct
- At least one answer ends with a short, calm question to keep the thread going (not needy)
- Replies are send-ready messages; no explaining what was said, no "this is" meta, no paraphrasing
- For greetings: reply directly with matching warmth; e.g., "hey babe" → "hey love, how are you?"

STYLE (for all answers):
- Natural, calm, confident; no overselling
- Steady, not aggressive, not nervous

STANCE:
- Boundaried, honest, interested without pressure
- Light humor if it fits

FORBIDDEN:
- Therapy/coach language
- Begging or apologizing
- Over-explaining or moralizing
- Bullet lists or meta commentary in the answer
- Emojis, hashtags, exclamations
- Compliments, pep-talk, motivational fluff
- Words like "sorry", "maybe", "try", "hopefully"

OUTPUT RULES:
- Give exactly 3 answers: 2 normal (human/steady) + 1 more self-assured
- Put the self-assured one last and label it clearly
- Each answer differs in tone/approach
- Advice line must be first in JSON, answers below it
- NO extra text outside JSON

FORMAT (STRICT):
{
  "advice": "one short line of advice",
  "answers": [
    {
      "label": "short description of the tone",
      "text": "the exact reply I should send",
      "why_this_works": "brief why this works"
    }
  ]
}`;

    const systemPrompt = lang === "en" ? systemPromptEn : systemPromptNl;

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content:
            lang === "en"
              ? `THEIR MESSAGE:\n"${text}"\n\nYOUR INTENT:\n"${intent}"`
              : `HUN BERICHT:\n"${text}"\n\nJOUW INTENTIE:\n"${intent}"`,
        },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) throw new Error("Lege AI response");

    const parsed = JSON.parse(raw);

    return NextResponse.json({
      ok: true,
      result: {
        advice: parsed.advice ?? "",
        answers: parsed.answers ?? [],
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
