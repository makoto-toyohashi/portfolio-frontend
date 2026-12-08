
import copy from "@/data/copy/app-api-ai-chat-route.json";
import { NextResponse } from "next/server";
import { forwardAi } from "@/lib/api/ai-server";

export async function POST(request: Request) {
  // クロスサイトからのブラウザ経由の呼び出しを拒否する。
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ message: copy.text001 }, { status: 403 });
  }
  const raw = await request.text();
  if (raw.length > 16000) {
    return NextResponse.json({ message: copy.text002 }, { status: 400 });
  }
  try {
    return await forwardAi("chat", JSON.parse(raw));
  } catch {
    return NextResponse.json({ message: copy.text003 }, { status: 400 });
  }
}
