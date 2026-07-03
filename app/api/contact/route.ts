import { NextRequest, NextResponse } from "next/server";
import { saveContactMessage } from "@/lib/leads";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || !email || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json({ error: "Please fill in every field with a valid email." }, { status: 400 });
  }

  await saveContactMessage(name, email, message);

  return NextResponse.json({ ok: true });
}
