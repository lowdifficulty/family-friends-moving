import { NextResponse } from "next/server";
import { ATTRIBUTION_COOKIE, attributionFromCookie } from "@/lib/attribution";
import { ContactError, SEND_FAILED, crmUrl, parseContact } from "@/lib/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cookie(request: Request, name: string): string | undefined {
  for (const part of (request.headers.get("cookie") ?? "").split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return undefined;
}

/** JSON from the pop-up and the script-run form; a plain form post when JavaScript is off. */
async function readBody(request: Request): Promise<{ raw: Record<string, unknown>; plain: boolean }> {
  const type = request.headers.get("content-type") ?? "";
  if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
    const data = Object.fromEntries((await request.formData().catch(() => new FormData())).entries());
    const message = typeof data.message === "string" ? data.message.trim() : "";
    return { raw: { ...data, message: message ? `Contact form: ${message}` : "" }, plain: true };
  }
  const raw = await request.json().catch(() => ({}));
  return { raw: raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {}, plain: false };
}

export async function POST(request: Request) {
  const { raw, plain } = await readBody(request);
  const done = (ok: boolean, json: Record<string, unknown>, status: number) =>
    // A relative Location works on any host (vercel.app, soulutions.live, local).
    plain ? new Response(null, { status: 303, headers: { Location: ok ? "/contact/sent" : "/contact/not-sent" } }) : NextResponse.json(json, { status });

  if (!raw.attribution) raw.attribution = attributionFromCookie(cookie(request, ATTRIBUTION_COOKIE), new Date());

  let input;
  try {
    input = parseContact(raw);
  } catch (error) {
    const message = error instanceof ContactError ? error.message : "Please check the form.";
    return done(false, { error: message }, 400);
  }
  // A bot filled in the hidden field: say thanks and drop it.
  if (!input) return done(true, { ok: true }, 200);

  try {
    const res = await fetch(crmUrl({ RX_CENTER_URL: process.env.RX_CENTER_URL, RX_CENTER_ACCOUNT: process.env.RX_CENTER_ACCOUNT }), {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": "soulutions-live-website" },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("contact.crm_rejected", res.status);
      return done(false, { error: SEND_FAILED }, 502);
    }
    return done(true, { ok: true }, 200);
  } catch (error) {
    console.error("contact.crm_unreachable", error instanceof Error ? error.name : "unknown");
    return done(false, { error: SEND_FAILED }, 502);
  }
}
