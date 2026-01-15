import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { Conversation } from "@/lib/conversations";

const store: Conversation[] = []; // tijdelijk (later DB)

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();

  const convo: Conversation = {
    id: crypto.randomUUID(),
    userId,
    title: body.title,
    content: body.content,
    tool: body.tool,
    createdAt: Date.now(),
  };

  store.push(convo);

  return NextResponse.json({ success: true, convo });
}
