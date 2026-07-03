import { NextRequest, NextResponse } from "next/server";
import { saveLead } from "@/lib/leads";
import { getEmailProvider } from "@/lib/email-provider";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const source = typeof body?.source === "string" ? body.source : "unknown";

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  await saveLead(email, source);
  await getEmailProvider().subscribe(email, source);

  return NextResponse.json({ ok: true });
}
