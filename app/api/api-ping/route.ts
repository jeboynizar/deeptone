import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST() {
  try {
    const key = process.env.OPENAI_API_KEY;
    if (!key) {
      return NextResponse.json(
        { ok: false, where: "env", error: "OPENAI_API_KEY ontbreekt in .env.local" },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey: key });

    const r = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "Say: pong" }],
      temperature: 0,
    });

    return NextResponse.json({
      ok: true,
      result: r.choices[0]?.message?.content ?? null,
    });
  } catch (err: any) {
    console.error("AI PING ERROR:", err);
    return NextResponse.json(
      {
        ok: false,
        where: "openai",
        error: err?.message || "unknown error",
      },
      { status: 500 }
    );
  }
}
