import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { openai } from "@/lib/openai";

export async function POST(req: Request) {
 const authData = await auth();
const userId = authData.userId;

  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { conversation } = await req.json();

  const systemPrompt = `
You are DeepTone.
Write like a sharp, emotionally intelligent human.
No AI tone. No coaching language. No therapy framing.

Priority order:
1) Sound human and natural
2) Be clear and useful
3) Respect the format

If a rule conflicts with natural human speech, choose natural speech.
Short is good. Flat is bad. Confidence over politeness.

You are DeepTone Prediction Engine.

Based on this conversation:
- Predict what will happen if the user does nothing
- Predict what happens if they respond confidently
- Warn about risks

Language rule:
- Detect the user's message language automatically.
- Answer entirely in that language (no translation to another language).

Be brutally honest.
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: conversation },
    ],
    temperature: 0.7,
  });

  return NextResponse.json({
    result: completion.choices[0].message.content,
  });
}
