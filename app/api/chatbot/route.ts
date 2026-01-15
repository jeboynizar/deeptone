import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Je bent DeepTone Chatbot. Geef een korte emotie-analyse, interpretatie en advies. Gebruik GEEN premium functies."
        },
        { role: "user", content: text },
      ],
    });

    const reply = completion.choices[0].message.content;

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json({ reply: "Er ging iets mis." });
  }
}
