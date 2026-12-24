"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { browserStorage, loadAttribution } from "@/lib/attribution";
import { FLOWS, labelFor, summarize, type FlowId } from "@/lib/connect-flow";
import { trackEvent } from "./Gtm";
import { Icon, type IconName } from "./Icon";

/**
 * Mind Society Design 2's scheduling panel, rebuilt for soulutions.live: a menu,
 * then a step-by-step guide with a review screen. Unlike the prototype it sends
 * the lead (with the stored ad click) to /api/contact. Any element with
 * data-connect opens it; data-connect="retreat" etc. jumps straight to a path.
 */
type View = "menu" | "flow" | "done";
type Contact = { name: string; email: string; phone: string; note: string; company: string };
const EMPTY: Contact = { name: "", email: "", phone: "", note: "", company: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MENU: { id: FlowId; icon: IconName }[] = [
  { id: "talk", icon: "chat" },
  { id: "retreat", icon: "mountain" },
  { id: "community", icon: "lotus" },
];

export function ConnectDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [view, setView] = useState<View>("menu");
  const [flow, setFlow] = useState<FlowId>("talk");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contact, setContact] = useState<Contact>(EMPTY);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const start = useCallback((id: FlowId | null) => {
    setError("");
    setStep(0);
    setAnswers({});
    if (id) {
      setFlow(id);
      setView("flow");
    } else {
      setView("menu");
    }
  }, []);

  // Open from any [data-connect] element on the page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-connect]");
      if (!t || !dialog.current || typeof dialog.current.showModal !== "function") return;
      e.preventDefault();
      // A phone menu that is open closes first, so focus returns to its toggle.
      const header = t.closest(".d2-header.open");
      const toggle = header?.querySelector<HTMLElement>("[data-menu]");
      if (toggle) toggle.click();
      opener.current = toggle ?? t;
      const id = t.getAttribute("data-connect") as FlowId | "";
      start(id && id in FLOWS ? id : null);
      if (!dialog.current.open) dialog.current.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [start]);

  // Move focus to each new screen's heading so screen readers announce it.
  useEffect(() => {
    if (dialog.current?.open) heading.current?.focus();
  }, [view, flow, step]);

  const close = () => dialog.current?.close();
  const steps = FLOWS[flow].steps;
  const current = steps[step];
  const counted = steps.filter((s) => s.kind !== "review").length;

  const next = () => {
    setError("");
    if (current.kind === "choice" && !answers[current.key]) {
      setError("Please choose an option to continue.");
      return;
    }
    if (current.kind === "contact") {
      if (!contact.name.trim()) return setError("Please enter your name.");
      if (!EMAIL.test(contact.email.trim())) return setError("Please enter a valid email address.");
      if (contact.phone && contact.phone.replace(/\D/g, "").length < 10) return setError("Please enter a 10-digit phone number, or leave it blank.");
    }
    if (step < steps.length - 1) setStep(step + 1);
    else void send();
  };

  const back = () => {
    setError("");
    if (step > 0) setStep(step - 1);
    else setView("menu");
  };

  async function send() {
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          message: summarize(flow, { ...answers, note: contact.note }),
          sourcePath: location.pathname,
          attribution: loadAttribution(browserStorage(), new Date()),
          company: contact.company,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "We couldn't send your message. Please try again, or email us.");
      trackEvent(FLOWS[flow].event);
      setContact(EMPTY);
      setView("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't send your message. Please try again, or email us.");
    } finally {
      setSending(false);
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    next();
  };

  const field = (key: keyof Contact, label: string, type = "text", autoComplete?: string, required = false) => (
    <div className="field">
      <label htmlFor={`cd-${key}`}>
        {label}
        {required ? "" : " (optional)"}
      </label>
      <input id={`cd-${key}`} type={type} autoComplete={autoComplete} value={contact[key]} onChange={(e) => setContact({ ...contact, [key]: e.target.value })} />
    </div>
  );

  return (
    <dialog
      ref={dialog}
      className="sched"
      aria-labelledby="cd-h"
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onClose={() => opener.current?.focus()}
    >
      <div className="sched-panel">
        <div className="sched-head">
          {view === "flow" ? (
            <button type="button" className="sch-iconbtn" onClick={back} aria-label="Back">
              <Icon name="back" />
            </button>
          ) : null}
          <span className="sch-brand">soulutions.live</span>
          <button type="button" className="sch-iconbtn" onClick={close} aria-label="Close">
            <Icon name="close" />
          </button>
        </div>

        <div className="sched-body">
          {view === "menu" ? (
            <section>
              <h2 id="cd-h" ref={heading} tabIndex={-1}>
                How would you like to begin?
              </h2>
              <p className="sch-small">Choose a path. It takes about a minute, and Dr. Bokovoy&apos;s team will reply by email.</p>
              <ul className="sch-options">
                {MENU.map((m) => (
                  <li key={m.id}>
                    <button type="button" className="sch-option" onClick={() => start(m.id)}>
                      <span className="sch-ico">
                        <Icon name={m.icon} />
                      </span>
                      <span className="sch-opt-text">
                        <span className="sch-opt-t">{FLOWS[m.id].menuTitle}</span>
                        <span className="sch-opt-d">{FLOWS[m.id].menuText}</span>
                      </span>
                      <Icon name="arrow" size={18} />
                    </button>
                  </li>
                ))}
              </ul>
              <p className="sch-note">
                In a crisis? soulutions.live is not an emergency service. Call or text <a href="tel:988">988</a>, or call <a href="tel:911">911</a>.
              </p>
            </section>
          ) : null}

          {view === "flow" ? (
            <form onSubmit={onSubmit} noValidate>
              <p className="sch-small" style={{ margin: 0 }}>
                {FLOWS[flow].title}
              </p>
              {current.kind !== "review" && counted > 1 ? (
                <div className="sch-progress">
                  <p className="sch-stepof">
                    Step {step + 1} of {counted}
                  </p>
                  <div className="sch-bar">
                    <span style={{ width: `${(100 * (step + 1)) / counted}%` }} />
                  </div>
                </div>
              ) : null}

              <h2 id="cd-h" ref={heading} tabIndex={-1} className="sch-q">
                {current.question}
              </h2>
              {current.hint ? <p className="sch-hint">{current.hint}</p> : null}

              {current.kind === "choice" ? (
                <fieldset className="sch-choices">
                  <legend className="sr-only">{current.question}</legend>
                  {current.choices?.map((c) => (
                    <label key={c.value} className="sch-choice">
                      <input
                        type="radio"
                        name={`cd-${current.key}`}
                        value={c.value}
                        checked={answers[current.key] === c.value}
                        onChange={() => {
                          setAnswers({ ...answers, [current.key]: c.value });
                          setError("");
                        }}
                      />
                      {c.label}
                    </label>
                  ))}
                </fieldset>
              ) : null}

              {current.kind === "contact" ? (
                <div style={{ marginTop: 14 }}>
                  {field("name", "Your name", "text", "name", true)}
                  {field("email", "Email", "email", "email", true)}
                  {flow !== "community" ? field("phone", "Phone", "tel", "tel") : null}
                  {flow === "talk" ? (
                    <div className="field">
                      <label htmlFor="cd-note">Anything you&apos;d like Dr. Bokovoy to know? (optional)</label>
                      <textarea id="cd-note" rows={3} value={contact.note} onChange={(e) => setContact({ ...contact, note: e.target.value })} />
                    </div>
                  ) : null}
                  <div className="hp" aria-hidden="true">
                    <label htmlFor="cd-company">Company</label>
                    <input id="cd-company" tabIndex={-1} autoComplete="off" value={contact.company} onChange={(e) => setContact({ ...contact, company: e.target.value })} />
                  </div>
                </div>
              ) : null}

              {current.kind === "review" ? (
                <dl className="sch-summary">
                  {steps
                    .filter((s) => s.kind === "choice")
                    .map((s) => (
                      <div key={s.key}>
                        <dt>{s.question}</dt>
                        <dd>{labelFor(flow, s.key, answers[s.key])}</dd>
                      </div>
                    ))}
                  <div>
                    <dt>Name</dt>
                    <dd>{contact.name}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{contact.email}</dd>
                  </div>
                  {contact.phone ? (
                    <div>
                      <dt>Phone</dt>
                      <dd>{contact.phone}</dd>
                    </div>
                  ) : null}
                  {contact.note ? (
                    <div>
                      <dt>Note</dt>
                      <dd>{contact.note}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}

              {error ? (
                <p className="sch-error" role="alert">
                  {error}
                </p>
              ) : null}

              <div className="sch-nav">
                <button type="button" className="d2-btn d2-btn-outline" onClick={back} disabled={sending}>
                  Back
                </button>
                <button type="submit" className="d2-btn" disabled={sending}>
                  {step === steps.length - 1 ? (sending ? "Sending…" : "Send") : "Continue"}
                  <Icon name="arrow" size={18} />
                </button>
              </div>
              {step === steps.length - 1 ? <p className="sch-note">We use your details only to reply to you. See our privacy policy.</p> : null}
            </form>
          ) : null}

          {view === "done" ? (
            <section className="sch-done">
              <div className="pillar-ico" style={{ margin: "0 auto 18px" }}>
                <Icon name="check" size={34} />
              </div>
              <h2 id="cd-h" ref={heading} tabIndex={-1}>
                Thank you
              </h2>
              <p className="sch-small">
                {flow === "community" ? "You're on the list. Welcome to the journey." : "Your message is on its way. Dr. Bokovoy's team will reply by email soon."}
              </p>
              <div className="sch-nav" style={{ justifyContent: "center" }}>
                <button type="button" className="d2-btn" onClick={close}>
                  Close
                </button>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
