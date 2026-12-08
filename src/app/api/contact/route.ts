
import copy from "@/data/copy/app-api-contact-route.json";
import { NextResponse } from "next/server";

/**
 * お問い合わせ受付API
 * 現在は未実装のため、501を返却する。
 */
export async function POST() {
  return NextResponse.json(
    {
      message: copy.text001,
    },
    {
      status: 501,
    }
  );
}
