import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const nickname = body?.nickname;
    const text = body?.text;

    if (typeof nickname !== "string" || !nickname.trim()) {
      return NextResponse.json(
        { error: "Nickname is required!" },
        { status: 400 },
      );
    }

    if (typeof text !== "string" || !text.trim()) {
      return NextResponse.json({ error: "Text is required!" }, { status: 400 });
    }

    const wordCount = text.trim().split(/\s+/).length;

    return NextResponse.json(
      {
        nickname: nickname.trim(),
        wordCount,
      },
      { status: 200 },
    );
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}
