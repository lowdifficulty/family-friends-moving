/** The pop-up's three paths and the lead message each one sends. Pure. */
export type FlowId = "talk" | "retreat" | "community";
export type Choice = { value: string; label: string };
export type Step = { key: string; question: string; hint?: string; choices?: Choice[]; kind: "choice" | "contact" | "review" };
export type Flow = {
  title: string;
  menuTitle: string;
  menuText: string;
  prefix: string;
  event: "lead_intro_request" | "lead_retreat_request" | "lead_community_join";
  steps: Step[];
};

const contact = (question: string, hint?: string): Step => ({ key: "contact", kind: "contact", question, hint });
const review: Step = { key: "review", kind: "review", question: "Review and send" };

export const FLOWS: Record<FlowId, Flow> = {
  talk: {
    title: "Talk with Dr. Bokovoy",
    menuTitle: "Talk with Dr. Bokovoy",
    menuText: "Request a free introductory conversation.",
    prefix: "Intro conversation request",
    event: "lead_intro_request",
    steps: [
      {
        key: "focus",
        kind: "choice",
        question: "What would you like to explore?",
        hint: "Choose the one closest to what's on your heart.",
        choices: [
          { value: "meaning", label: "Finding meaning and purpose" },
          { value: "faith", label: "Questions of faith" },
          { value: "grief", label: "Grief or loss" },
          { value: "transition", label: "A life transition" },
          { value: "other", label: "Something else" },
        ],
      },
      {
        key: "returning",
        kind: "choice",
        question: "Have you spoken with Dr. Bokovoy before?",
        choices: [
          { value: "new", label: "I'm new" },
          { value: "returning", label: "I've spoken with Dr. Bokovoy before" },
        ],
      },
      contact("How can we reach you?", "We'll reply by email to find a time."),
      review,
    ],
  },
  retreat: {
    title: "Ask about a retreat",
    menuTitle: "Ask about a retreat",
    menuText: "Day and weekend retreats in the mountains.",
    prefix: "Retreat inquiry",
    event: "lead_retreat_request",
    steps: [
      {
        key: "type",
        kind: "choice",
        question: "Which retreat interests you?",
        choices: [
          { value: "day", label: "Day retreat" },
          { value: "weekend", label: "Weekend retreat" },
          { value: "unsure", label: "Not sure yet" },
        ],
      },
      {
        key: "when",
        kind: "choice",
        question: "When would you like to go?",
        choices: [
          { value: "spring", label: "Spring" },
          { value: "summer", label: "Summer" },
          { value: "fall", label: "Fall" },
          { value: "winter", label: "Winter" },
          { value: "dates", label: "Send me upcoming dates" },
        ],
      },
      {
        key: "size",
        kind: "choice",
        question: "How many people?",
        choices: [
          { value: "1", label: "Just me" },
          { value: "2", label: "2 people" },
          { value: "3-5", label: "3–5 people" },
          { value: "6+", label: "A group of 6+" },
        ],
      },
      contact("How can we reach you?", "We'll send dates and details by email."),
      review,
    ],
  },
  community: {
    title: "Join the community",
    menuTitle: "Join the community",
    menuText: "Occasional updates on retreats, books and gatherings.",
    prefix: "Community sign-up (updates only)",
    event: "lead_community_join",
    steps: [contact("Join the journey", "Just your name and email. Unsubscribe any time.")],
  },
};

export function labelFor(flow: FlowId, key: string, value: string | undefined): string | undefined {
  return FLOWS[flow].steps.find((s) => s.key === key)?.choices?.find((c) => c.value === value)?.label;
}

/** The lead message RX Center receives, e.g. "Retreat inquiry: Weekend retreat · Spring · 2 people". */
export function summarize(flow: FlowId, answers: Record<string, string>): string {
  const f = FLOWS[flow];
  const parts = f.steps
    .filter((s) => s.kind === "choice")
    .map((s) => labelFor(flow, s.key, answers[s.key]))
    .filter((l): l is string => Boolean(l));
  const head = parts.length ? `${f.prefix}: ${parts.join(" · ")}` : f.prefix;
  const note = (answers.note ?? "").trim();
  return note ? `${head}\n\n${note}` : head;
}

export type ContactFields = { name: string; email: string; phone: string; note: string };

/** Whether a flow's contact step shows the phone and note fields. */
export const showsPhone = (flow: FlowId) => flow !== "community";
export const showsNote = (flow: FlowId) => flow === "talk";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The contact step's error, checking only the fields this flow shows ("" when fine). */
export function contactError(flow: FlowId, c: ContactFields): string {
  if (!c.name.trim()) return "Please enter your name.";
  if (!EMAIL_RE.test(c.email.trim())) return "Please enter a valid email address.";
  if (showsPhone(flow) && c.phone && c.phone.replace(/\D/g, "").length < 10) return "Please enter a 10-digit phone number, or leave it blank.";
  return "";
}

/** What the pop-up sends: details typed in another flow are left out. */
export function contactPayload(flow: FlowId, c: ContactFields, answers: Record<string, string>) {
  return {
    name: c.name,
    email: c.email,
    phone: showsPhone(flow) ? c.phone : "",
    message: summarize(flow, { ...answers, note: showsNote(flow) ? c.note : "" }),
  };
}
