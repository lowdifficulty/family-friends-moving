# soulutions.live Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Next.js web application for soulutions.live, in `soulutions-live/`, that looks like the mockup, behaves like Mind Society Design 2, and sends every lead with its ad click to RX Center.

**Architecture:** Static App Router pages rendered from typed content files; one client `ConnectDialog` (Design 2's step-by-step panel) driven by a pure flow module; `/api/contact` validates and forwards to RX Center. Plumbing copied from Khaleidoscope (`/home/user/khaleidoscope-health-care`), look from Mind Society Design 2 recolored to the mockup.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript strict, plain CSS (one `globals.css` with Design 2's class vocabulary), `next/font/google` (Cormorant Garamond, Belleza, Roboto), vitest, sharp (image prep only).

**Spec:** `docs/superpowers/specs/2026-12-24-soulutions-live-design.md`

## Global Constraints

- All code lives under `soulutions-live/`; nothing at the repository root changes.
- Node >= 22; `npm` with a committed `package-lock.json`.
- `SITE.url` = `https://soulutions.live`; wordmark text "soulutions.live"; tagline "PEOPLE • PLANET • BRIGHTER TOMORROWS".
- Every `*.vercel.app` host: `X-Robots-Tag: noindex, nofollow` and robots `disallow: /`.
- RX Center endpoint: `${RX_CENTER_URL || "https://rx.center"}/api/contact?account=${RX_CENTER_ACCOUNT || "soulutions-live"}`.
- GTM id from `NEXT_PUBLIC_GTM_ID`; when unset, no tag loads. dataLayer events carry no personal data.
- Colors: forest `#0f2a1f`, forest-2 `#173a2b`, forest-3 `#0a1f16`, cream `#fbf6ea`, parchment `#f3ead3`, gold `#c9a24a`, gold-light `#e8c979`, ink `#1d2a22`, muted `#5d6b61`, line `#e6dcc2`.
- Client-supplied facts are written as visible placeholder text and a `TODO(client)` comment; nothing invented about Dr. Bokovoy.
- No treatment or diagnosis claims in copy.

## Review Focus

1. Visitor without JavaScript clicks "Book a Retreat": the link must still go to `/contact`, not do nothing.
2. RX Center account not created yet (CRM returns 4xx/5xx or times out): the form shows "We couldn't send your message…", keeps the answers, and the route returns 502.
3. Visitor lands from an ad, browses, returns 10 days later and submits: the original click is still attached; after 30 days it is dropped.
4. localStorage blocked (Safari private mode, embedded browsers): pages and forms work, just without attribution.
5. Bot fills the hidden `company` field: route returns `{ ok: true }` and forwards nothing.

---

### Task 1: App scaffold, site config, SEO helpers

**Files:**
- Create: `soulutions-live/package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `.gitignore`, `next-env.d.ts` (generated), `README.md`
- Create: `soulutions-live/src/lib/site.ts`, `src/lib/seo.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`
- Test: `soulutions-live/tests/seo.test.ts`

**Interfaces:**
- Produces: `SITE` (`name`, `legalName`, `url`, `email`, `phone: string | null`, `ogImage`), `NAV: {href,label}[]` (About, Services, Network, Retreats, Books, Contact), `absoluteUrl(path: string): string`, `pageMetadata({path,title,description,image?}): Metadata`, `organizationJsonLd(): object[]`, `personJsonLd(): object`, `isIndexableHost(host: string): boolean`, `PAGES: {path,changeFrequency,priority}[]` used by sitemap.

- [ ] **Step 1:** Copy `tsconfig.json`, `vitest.config.ts` from Khaleidoscope unchanged; `next.config.ts` with the same security headers and vercel.app noindex rule, no redirects; `package.json` deps `next@^15.5.20`, `react@^19.2.7`, `react-dom@^19.2.7`; dev deps `typescript`, `@types/*`, `vitest@^3.2.7`, `sharp`; scripts `dev`, `build`, `start`, `typecheck`, `test`.
- [ ] **Step 2: Write failing tests** in `tests/seo.test.ts`:
  - `absoluteUrl("/")` → `"https://soulutions.live"`; `absoluteUrl("/books")` → `"https://soulutions.live/books"`
  - `isIndexableHost("soulutions.live")` and `("www.soulutions.live")` true; `("soulutions-live.vercel.app")`, `("")` false
  - `pageMetadata({path:"/about",title:"T"}).alternates.canonical` → `"https://soulutions.live/about"`
- [ ] **Step 3:** Run `npm test` → FAIL (modules missing).
- [ ] **Step 4:** Implement `site.ts`, `seo.ts` (Organization + WebSite JSON-LD sitewide, Person for `/about`), `robots.ts` using `isIndexableHost`, `sitemap.ts` from `PAGES`.
- [ ] **Step 5:** `npm install && npm test && npx tsc --noEmit` → PASS.
- [ ] **Step 6:** Commit "soulutions.live: scaffold, site config and SEO helpers".

### Task 2: Ad attribution capture

**Files:**
- Create: `soulutions-live/src/lib/attribution.ts`, `src/components/AttributionCapture.tsx`
- Test: `soulutions-live/tests/attribution.test.ts`

**Interfaces:**
- Produces: `ATTRIBUTION_KEYS` (same 11 keys as RX Center `src/lib/attribution/index.ts`), `type Attribution`, `attributionFromUrl(search: string, path: string, referrer: string, ownHost: string, now: Date): Attribution | null`, `saveAttribution(a: Attribution, storage: Storage | null): void`, `loadAttribution(storage: Storage | null, now: Date): Attribution | undefined`, storage key `sl-attribution`, `MAX_AGE_MS = 30 * 24 * 3600 * 1000`. `<AttributionCapture />` client component calls these on mount.

- [ ] **Step 1: Write failing tests:**
  - `?utm_source=meta&fbclid=abc` on `/retreats` → `{utm_source:"meta", fbclid:"abc", landingPath:"/retreats", capturedAt: now.toISOString()}`
  - no ad keys → `null` (an organic visit does not overwrite a stored click)
  - saved 10 days ago → `loadAttribution` returns it; saved 31 days ago → `undefined`
  - `storage` that throws on every call, or `null` → save is a no-op, load returns `undefined`
  - value longer than 200 chars is cut to 200
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement; storage access wrapped in try/catch.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit "soulutions.live: keep the latest ad click for 30 days".

### Task 3: Contact validation and RX Center forwarding

**Files:**
- Create: `soulutions-live/src/lib/contact.ts`, `src/app/api/contact/route.ts`
- Test: `soulutions-live/tests/contact.test.ts`

**Interfaces:**
- Consumes: `ATTRIBUTION_KEYS` from Task 2.
- Produces: `type ContactInput = { name: string; email: string; phone: string; message: string; sourcePath: string; attribution?: Attribution }`, `class ContactError`, `parseContact(raw: unknown): ContactInput | null`, `crmUrl(env: {RX_CENTER_URL?: string; RX_CENTER_ACCOUNT?: string}): string`. Route: `POST /api/contact` → `200 {ok:true}` | `400 {error}` | `502 {error:"We couldn't send your message. Please try again, or email us."}`.

- [ ] **Step 1: Write failing tests:**
  - valid input passes through trimmed, email lowercased
  - `company: "x"` → `null`
  - bad email → `ContactError("Please enter a valid email address.")`; empty message → `ContactError("Please enter a message.")`; 7-digit phone → `ContactError("Please enter a 10-digit phone number, or leave it blank.")`
  - `sourcePath: "javascript:x"` → `"/"`
  - attribution with an unknown key `evil` → dropped; known keys kept
  - `crmUrl({})` → `"https://rx.center/api/contact?account=soulutions-live"`
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement `contact.ts`; route mirrors Khaleidoscope's (`runtime = "nodejs"`, 10 s `AbortSignal.timeout`, `User-Agent: soulutions-live-website`, logs `contact.crm_rejected` / `contact.crm_unreachable` without personal data).
- [ ] **Step 4:** `npm test && npx tsc --noEmit` → PASS.
- [ ] **Step 5:** Commit "soulutions.live: contact API forwarding to RX Center".

### Task 4: Connect flow logic

**Files:**
- Create: `soulutions-live/src/lib/connect-flow.ts`
- Test: `soulutions-live/tests/connect-flow.test.ts`

**Interfaces:**
- Produces: `type FlowId = "talk" | "retreat" | "community"`; `type Step = { key: string; question: string; hint?: string; choices?: {value,label}[]; kind: "choice" | "contact" | "review" }`; `FLOWS: Record<FlowId, {title: string; event: "lead_intro_request" | "lead_retreat_request" | "lead_community_join"; steps: Step[]}>`; `summarize(flow: FlowId, answers: Record<string,string>): string`.
- Steps (spec): talk = `focus` (Finding meaning and purpose / Questions of faith / Grief or loss / A life transition / Something else) → `returning` (I'm new / I've spoken with Dr. Bokovoy before) → `contact` → `review`. retreat = `type` (Day retreat / Weekend retreat / Not sure yet) → `when` (Spring / Summer / Fall / Winter / Send me upcoming dates) → `size` (Just me / 2 people / 3–5 people / A group of 6+) → `contact` → `review`. community = `contact` only (name, email).

- [ ] **Step 1: Write failing tests:**
  - `summarize("retreat", {type:"weekend", when:"spring", size:"2", note:""})` → `"Retreat inquiry: Weekend retreat · Spring · 2 people"`
  - `summarize("talk", {focus:"grief", returning:"new", note:"Lost my father"})` → `"Intro conversation request: Grief or loss · I'm new\n\nLost my father"`
  - `summarize("community", {})` → `"Community sign-up (updates only)"`
  - every `FLOWS[*].steps` ends with `contact` then `review`, except community (`contact` only)
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit "soulutions.live: connect flows and lead summaries".

### Task 5: Design system, layout, header, footer, pop-up

**Files:**
- Create: `soulutions-live/src/app/globals.css`, `src/app/layout.tsx`, `src/app/not-found.tsx`, `src/components/Header.tsx`, `Footer.tsx`, `Gtm.tsx`, `JsonLd.tsx`, `Logo.tsx`, `Icon.tsx`, `ConnectDialog.tsx`, `ConnectButton.tsx`
- Create: `soulutions-live/tools/prep-images.mjs`, `design/mockup.png`, `public/images/*.webp`

**Interfaces:**
- Consumes: `SITE`, `NAV`, `FLOWS`, `summarize`, `loadAttribution`, `trackEvent`.
- Produces: `<ConnectButton flow?: FlowId className? >children</ConnectButton>`: renders `<a href="/contact" data-connect={flow ?? ""}>`; a document-level click listener in `ConnectDialog` intercepts `[data-connect]` and opens the dialog at the menu (empty) or that flow. `trackEvent(event: string)` in `Gtm.tsx`.
- Images (cropped from the mockup by `tools/prep-images.mjs` with sharp, each to webp): `emblem.webp` (round logo mark), `hero-podium.webp`, `retreat-hiker.webp`, `canyon-sunset.webp`, `day-retreat.webp`, `weekend-lodge.webp`, `book-cover.webp`, `mountains-band.webp`, `og-image.jpg` (1200×630).

- [ ] **Step 1:** Write `prep-images.mjs` with crop boxes measured on the 1536×1024 mockup; run it; open each output to confirm the crop shows the intended subject.
- [ ] **Step 2:** `globals.css`: Design 2's class vocabulary (`.d2-wrap`, `.d2-sec`, `.d2-head`, `.d2-btn` variants, `.d2-hero`, `.d2-svc-grid`, `.d2-values`, `.d2-steps`, `.d2-facts`, `.d2-faq`, `.d2-cta`, `.d2-footer`, `.d2-header`, `.sched*`, `.sch-*`) with Mind Society's spacing and breakpoints, recolored: espresso → forest, clay → gold, sand → parchment; primary buttons are gold pills with dark text and "→"; gold hairline dividers between dark and light bands.
- [ ] **Step 3:** `layout.tsx`: fonts via `next/font/google`, `organizationJsonLd()`, Header, `<main>`, Footer, `<ConnectDialog />`, `<AttributionCapture />`, `<Gtm />`.
- [ ] **Step 4:** Header: emblem + wordmark + tagline, NAV, gold "Book a Retreat" `ConnectButton flow="retreat"`, phone menu below 1180px (Design 2 behavior). Footer: brand, nav, contact (email; phone only when set), legal links, "Join Our Community" `ConnectButton flow="community"`, crisis line "If you're in crisis, call or text 988."
- [ ] **Step 5:** `ConnectDialog`: native `<dialog>`, centered card ≥640px, full-screen below; menu → steps with "Step n of t" and bar; back, close, Esc; contact step fields name, email, phone (optional), note (talk only), hidden `company`; review lists answers; send posts `{name,email,phone,message:summarize(...),sourcePath:location.pathname,attribution:loadAttribution(localStorage,new Date()),company}`; on 200 → thank-you view + `trackEvent(FLOWS[f].event)`; on error → message from response, answers kept; focus moves to each step's heading; Tab stays inside.
- [ ] **Step 6:** `npm run build` → succeeds; `npm run dev`, open `/`, click "Book a Retreat", walk the retreat flow to review (with CRM unreachable the send shows the error text). Screenshot at 390px and 1440px.
- [ ] **Step 7:** Commit "soulutions.live: design system, layout and connect dialog".

### Task 6: Home page

**Files:**
- Create: `soulutions-live/src/content/home.ts`, `src/app/page.tsx`

**Interfaces:**
- Consumes: Task 5 components and classes.

- [ ] **Step 1:** `home.ts` holds all copy for the ten home sections listed in the spec ("Home, top to bottom"), mockup copy verbatim; FAQ (5 questions: What is spiritual guidance? / Do I need to be religious? / What happens in a first conversation? / Where are retreats held? `TODO(client)` / How much does it cost? `TODO(client)`); "Meet your guide" card with placeholder bio line.
- [ ] **Step 2:** `page.tsx` renders the sections in order using Design 2 classes; hero image `priority`; metadata title "Dr. David Bokovoy | Spiritual Guidance, Retreats & Books | soulutions.live".
- [ ] **Step 3:** `npm run build` → succeeds; screenshot `/` at 390px and 1440px and compare against `design/mockup.png` section by section.
- [ ] **Step 4:** Commit "soulutions.live: home page".

### Task 7: Inner pages, legal pages, contact page

**Files:**
- Create: `soulutions-live/src/content/pages.ts`, `src/components/PageTemplate.tsx`, `src/app/{about,services,retreats,books,network,contact,privacy-policy,terms-and-conditions}/page.tsx`, `src/components/ContactForm.tsx`

**Interfaces:**
- Consumes: `pageMetadata`, `personJsonLd`, `ConnectButton`, `parseContact` messages via `/api/contact`.
- Produces: `PageTemplate({ kicker, title, intro, image?, sections: {heading, body: string[]}[], cta: {label, flow} })`.

- [ ] **Step 1:** `pages.ts` content per spec "Pages" table; `TODO(client)` placeholders shown as `[Client to supply: …]` in a muted style.
- [ ] **Step 2:** Pages render `PageTemplate`; `/about` adds `personJsonLd()`; `/books` lists the book with cover and an outbound link placeholder; `/contact` shows `ContactForm` (name, email, phone, message, hidden company) plus three `ConnectButton`s.
- [ ] **Step 3:** Add every path to `PAGES` (Task 1) so the sitemap lists them; `npm test` (seo test asserts sitemap has 9 URLs) → PASS.
- [ ] **Step 4:** `npm run build` → all routes static except `/api/contact`; click through every nav link in the dev server with no 404s.
- [ ] **Step 5:** Commit "soulutions.live: inner, legal and contact pages".

### Task 8: Verify and deploy a Vercel link

- [ ] **Step 1:** `npm test && npx tsc --noEmit && npm run build` → all pass.
- [ ] **Step 2:** Playwright pass: every page at 390px and 1440px, no console errors; JS disabled → "Book a Retreat" navigates to `/contact`.
- [ ] **Step 3:** Push branch; create Vercel project `soulutions-live` (root directory `soulutions-live`) and deploy; confirm the `*.vercel.app` URL serves `/`, sends `X-Robots-Tag: noindex`, and `/robots.txt` disallows all.
- [ ] **Step 4:** Report the link, the RX Center sub-account step, and the `TODO(client)` list.
