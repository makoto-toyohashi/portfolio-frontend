
import copy from "@/data/copy/lib-api-ai-server.json";
import "server-only";
import { auth0 } from "@/lib/auth0";
import { NextResponse } from "next/server";

/** 認証済みユーザーのみ許可。共有キーはサーバー内に保持する。 */
export async function forwardAi(path: string, body?: unknown) {
  const session = await auth0.getSession();
  if (!session) {
    return NextResponse.json({ message: copy.text001 }, { status: 401 });
  }

  const key = process.env.AI_ACCESS_KEY;
  const base = process.env.API_BASE_URL ?? "http://localhost:8080/api/v1";
  if (!key) {
    return NextResponse.json({ message: copy.text002 }, { status: 503 });
  }

  try {
    const response = await fetch(`${base.replace(/\/$/, "")}/ai/${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: { "X-AI-Key": key, "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(120_000),
    });

    if (!response.ok) {
      const limited = response.status === 429;
      return NextResponse.json({
        message: limited ? copy.text003 :
          copy.text004,
      }, { status: limited ? 429 : response.status === 400 ? 400 : 503 });
    }

    return NextResponse.json(await response.json());
  } catch {
    return NextResponse.json({ message: copy.text005 }, { status: 503 });
  }
}
