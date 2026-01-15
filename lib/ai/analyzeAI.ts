import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function analyzeText(text: string) {
  const systemPrompt = `
Je bent DeepTone ANALYZER.
Je kiest ÉÉN beste volgende stap.
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: text },
    ],
    temperature: 0.6,
    response_format: { type: "json_object" },
  });

  return completion.choices[0]?.message?.content;
}
