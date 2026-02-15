import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const REQUIRED_ENV_VARS = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "MAIL_TO",
  "MAIL_FROM",
];

function jsonError(message, status) {
  return NextResponse.json({ error: message }, { status });
}

function getMissingEnvVars() {
  return REQUIRED_ENV_VARS.filter((name) => !process.env[name]);
}

function countWords(value) {
  return value.trim().split(/\s+/).length;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const nickname = body?.nickname?.trim();
    const text = body?.text?.trim();

    if (typeof nickname !== "string" || !nickname) {
      return jsonError("Nickname is required!", 400);
    }

    if (typeof text !== "string" || !text) {
      return jsonError("Text is required!", 400);
    }

    const missingEnvVars = getMissingEnvVars();
    if (missingEnvVars.length > 0) {
      return jsonError("Email configuration is missing on server", 500);
    }

    const wordCount = countWords(text);
    const smtpPort = Number(process.env.SMTP_PORT);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.MAIL_TO,
      subject: `New submission from ${nickname}`,
      text: `Nickname: ${nickname}\nWord count: ${wordCount}\n\nText:\n${text}`,
    });

    return NextResponse.json({ nickname, wordCount }, { status: 200 });
  } catch {
    return jsonError("Failed to process request", 500);
  }
}
