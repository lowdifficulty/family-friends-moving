"use client";
import { useState, type FormEvent } from "react";
import { browserStorage, loadAttribution } from "@/lib/attribution";
import { trackEvent } from "./Gtm";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

/** Plain contact form; sends to /api/contact like the pop-up. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, message: `Contact form: ${data.message ?? ""}`.trim(), sourcePath: location.pathname, attribution: loadAttribution(browserStorage(), new Date()) }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error || "We couldn't send your message. Please try again, or email us.");
      trackEvent("lead_intro_request");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "We couldn't send your message. Please try again, or email us." });
    }
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h2>Send a message</h2>
      <div className="row2">
        <div className="field">
          <label htmlFor="cf-name">Your name</label>
          <input id="cf-name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-phone">Phone (optional)</label>
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" rows={5} required />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="d2-btn" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className={`form-status ${status.kind === "error" ? "err" : "ok"}`} role="status" aria-live="polite">
        {status.kind === "sent" ? "Thank you. Your message is on its way, and we'll reply by email soon." : status.kind === "error" ? status.message : ""}
      </p>
    </form>
  );
}
