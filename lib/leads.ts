import { existsSync } from "fs";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

// Storage for email captures (newsletter signups + contact form messages).
//
// MVP behaviour: writes to a local JSON file under .data/ so the site works
// out of the box with zero setup.
//
// Production swap-in: when KV_REST_API_URL / KV_REST_API_TOKEN are present
// (Vercel KV / Upstash Redis, added automatically when you attach a Vercel
// KV store to this project) this uses that instead. No calling code needs
// to change — see saveLead() below.
//
// To send the email on to Resend/Mailchimp/etc, implement the
// EmailProvider interface in lib/email-provider.ts and call it from
// app/api/subscribe/route.ts alongside saveLead().

export interface Lead {
  email: string;
  source: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");

function hasKv() {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

async function kvSaveLead(lead: Lead) {
  const { kv } = await import("@vercel/kv");
  const key = "leads";
  const existing = (await kv.get<Lead[]>(key)) || [];
  existing.push(lead);
  await kv.set(key, existing);
}

async function fileSaveLead(lead: Lead) {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
  let leads: Lead[] = [];
  if (existsSync(DATA_FILE)) {
    try {
      leads = JSON.parse(await readFile(DATA_FILE, "utf-8"));
    } catch {
      leads = [];
    }
  }
  leads.push(lead);
  await writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

export async function saveLead(email: string, source: string): Promise<void> {
  const lead: Lead = { email, source, createdAt: new Date().toISOString() };
  if (hasKv()) {
    await kvSaveLead(lead);
  } else {
    await fileSaveLead(lead);
  }
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

const CONTACT_FILE = path.join(DATA_DIR, "contact-messages.json");

export async function saveContactMessage(
  name: string,
  email: string,
  message: string
): Promise<void> {
  const entry: ContactMessage = { name, email, message, createdAt: new Date().toISOString() };

  if (hasKv()) {
    const { kv } = await import("@vercel/kv");
    const key = "contact-messages";
    const existing = (await kv.get<ContactMessage[]>(key)) || [];
    existing.push(entry);
    await kv.set(key, existing);
    return;
  }

  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
  let messages: ContactMessage[] = [];
  if (existsSync(CONTACT_FILE)) {
    try {
      messages = JSON.parse(await readFile(CONTACT_FILE, "utf-8"));
    } catch {
      messages = [];
    }
  }
  messages.push(entry);
  await writeFile(CONTACT_FILE, JSON.stringify(messages, null, 2), "utf-8");
}
