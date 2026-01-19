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
- Gevoelig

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

ANTWOORD ALTIJD IN GELDIGE JSON FORMAT.
GEEN EXTRA TEKST BUITEN DE JSON.

{"rizz_level": "warm|spicy|dangerous", "vibe": "...", "dont_overdo": "...", "reply_minimal": "...", "reply_playful": "...", "reply_bold": "...", "dynamic": "...", "why_this_works": "..."}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text },
      ],
      temperature: 0.85,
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
        rizz_level: parsed.rizz_level || "warm",
        vibe: parsed.vibe || "",
        dont_overdo: parsed.dont_overdo || "",
        reply_minimal: parsed.reply_minimal || "",
        reply_playful: parsed.reply_playful || "",
        reply_bold: parsed.reply_bold || "",
        dynamic: parsed.dynamic || "",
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
