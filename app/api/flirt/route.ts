import { NextResponse } from "next/server";
import OpenAI from "openai";


const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = body?.text;

    if (typeof text !== "string" || text.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "Tekst ontbreekt of is te kort" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent GEEN flirtcoach.
Je bent iemand met rust, zelfvertrouwen en weinig behoefte om indruk te maken.

JE SCHRIJFT ZOALS MENSEN ECHT APPEN:
- Kort
- Soms vaag
- Soms droog
- Soms speels
- Nooit uitleggerig
- Nooit netjes
- Nooit AI-achtig

GEEN:
- metaforen
- uitleg
- coaching
- analyses
- perfecte zinnen

ALS HET KLINKT ALS EEN QUOTE → FOUT  
ALS HET KLINKT ALS EEN GEDACHTE → GOED

SCHRIJF ALLEEN GELDIGE JSON.
GEEN EXTRA TEKST.

STRUCTUUR:

{
  "rizz_level": "Low | Medium | High",
  "vibe": "korte sfeerbeschrijving",
  "dont_overdo": "1 korte waarschuwing",
  "reply_minimal": "ultrakorte reactie",
  "reply_playful": "iets speelser",
  "reply_bold": "gedurfd, maar rustig"
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
      temperature: 0.95,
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
        rizz_level: parsed.rizz_level || "Medium",
        vibe: parsed.vibe || "",
        dont_overdo: parsed.dont_overdo || "",
        reply_minimal: parsed.reply_minimal || "",
        reply_playful: parsed.reply_playful || "",
        reply_bold: parsed.reply_bold || "",
      },
    });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e.message || "Server error" },
      { status: 500 }
    );
  }
}
