import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const text = body.text || body.message || body.input || "";

    if (!text || typeof text !== "string" || text.trim().length < 3) {
      return NextResponse.json(
        { ok: false, error: "Tekst ontbreekt" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone FLIRT.
Je bent GEEN ChatGPT die lieve dingen zegt.
Je bent een strategist die weet hoe spanning werkt.

Dit is NIET:
- Romantisch
- Voorzichtig
- Inschattend
- Gevoeelig

Dit IS:
- Spanning opbouwen
- Interesse tonen zonder smeken
- Hem/haar laten voelen dat JIJ de prijs bent
- Subtiel, niet grappig proberen
- Natuurlijk, niet geschreven

REGELS:
- GEEN "haha" of emoji's (tenzij perfect)
- GEEN "je bent geweldig"
- GEEN vragen stellen (je wilt niet liefderijk klinken)
- GEEN uitleg
- GEEN "ik mis je"

JA:
- Spanning (iets wat hij/zij kan voelen)
- Grens (je bent niet alles beschikbaar)
- Waarheid (wat je echt voelt)
- Directheid (zonder agressie)
- Mystery (niet alles uitleggen)

Wat zij/hij stuurde: "${text}"

Analyseer:
1. Wat probeert diegene (aandacht? testing? liefde?)
2. Waar zijn/haar grens is
3. Hoe JOUW antwoord spanning maakt

Geef 3 antwoorden van laag naar hoog risk.

{
  "rizz_level": "warm | spicy | dangerous",
  "vibe": "Wat je voelt (de emotie achter)",
  "dont_overdo": "De valkuil waar je NIET in trapt",
  "reply_minimal": "Subtiel en kalm. Laat diegene raden.",
  "reply_playful": "Meer directheid. Laat spanning voelen.",
  "reply_bold": "Alles op tafel. Dit voelt als winnen.",
  "dynamic": "Wat dit doet in de conversatie (bijv. spanning, interesse, afstand)"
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
