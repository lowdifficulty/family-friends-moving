import { NextResponse } from "next/server";
import { ContactError, crmUrl, parseContact } from "@/lib/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SEND_FAILED = "We couldn't send your message. Please try again, or email us.";

export async function POST(request: Request) {
  let input;
  try {
    input = parseContact(await request.json().catch(() => ({})));
  } catch (error) {
    const message = error instanceof ContactError ? error.message : "Please check the form.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  // A bot filled in the hidden field: say thanks and drop it.
  if (!input) return NextResponse.json({ ok: true });

  try {
    const res = await fetch(crmUrl({ RX_CENTER_URL: process.env.RX_CENTER_URL, RX_CENTER_ACCOUNT: process.env.RX_CENTER_ACCOUNT }), {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "soulutions-live-website" },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("contact.crm_rejected", res.status);
      return NextResponse.json({ error: SEND_FAILED }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("contact.crm_unreachable", error instanceof Error ? error.name : "unknown");
    return NextResponse.json({ error: SEND_FAILED }, { status: 502 });
  }
}
