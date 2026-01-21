import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (typeof text !== "string" || text.trim().length < 3) {
      return NextResponse.json(
        { ok: false, error: "Tekst ontbreekt of is te kort" },
        { status: 400 }
      );
    }

    const systemPrompt = `
Je bent DeepTone FLIRT.

Je schrijft ANTWOORDEN op een bericht dat IEMAND JOU heeft gestuurd.
Je schrijft hoe JIJ TERUGFLIRT.

niks mag lijken als of het ai is gemaakt of gegenereerd.dus maak het menselijk en echt.
JE MOET 3 VOLLEDIGE ANTWOORDEN GEVEN.

STIJLEN:
1. Altijd veilig (werkt bijna altijd, rustig, niet needy) 
2. Zelfverzekerd (frame houden, subtiel dominant)
3. Alleen als je lef hebt (meer spanning, hoger risico)

REGELS:
- Natuurlijk Nederlands
- Geen emoji’s (tenzij perfect, max 1)
- Geen “haha”
- Geen vragen stellen
- Geen uitleg in het antwoord
- Geen complimenten als “je bent geweldig”
- Geen needy gedrag

ELK ANTWOORD:
- Is volledig (geen snippet)
- Klinkt alsof een echt persoon het stuurt
- Bouwt spanning of behoudt waarde

ANTWOORD ALLEEN IN GELDIGE JSON.
GEEN EXTRA TEKST.

FORMAT:
{
  "answers": [
    {
      "label": "Altijd veilig",
      "text": "Volledig flirt-antwoord",
      "when_to_use": "Wanneer dit het beste werkt"
    }
  ]
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.9,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `HUN BERICHT:\n"${text}"`,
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
