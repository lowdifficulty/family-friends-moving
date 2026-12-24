# soulutions.live website: design

Date: 2026-12-24
Status: approved by the user ("make it a web application ... for now just a
Vercel link")

## Intent and why

Dr. David Bokovoy (CEO & founder) is being presented as a spiritual guide.
Meta and Google ads will send people who are looking for spiritual guidance to
this site. The site's job is to turn that ad traffic into leads: people who
ask to talk with Dr. Bokovoy, ask about a day or weekend retreat, or join the
community. Each lead must reach the RX Center CRM along with the ad that
brought it, so the ads can be judged on results.

Client contact: Roger Taylor at World Hive Corp. Dr. Bokovoy has approved being
presented this way (confirmed by the user, 2026-12-24).

## Where it lives and ships

- A Next.js web application in the `soulutions-live/` folder of this
  repository (the session's working repository), on branch
  `claude/trusting-hawking-j5w1va`. The moving-company site at the repository
  root is not touched.
- Shown on a Vercel preview/production `*.vercel.app` link for now, as its own
  Vercel project with root directory `soulutions-live`. It moves to
  **soulutions.live** later; `SITE.url` is already `https://soulutions.live`,
  and every `*.vercel.app` host sends `noindex`.

## What it is based on

**Look and page structure: Mind Society Design 2** (Vercel project
`mind-society-redesign-review`, viewed with `?design=2`). That build is a
static review prototype; its booking pop-up makes no network requests. It
supplies:

- Section rhythm of the home page: hero, welcome, "how we can help" cards,
  approach (four values), meet-your-guide, "how does it work?" in three steps,
  what to expect, FAQ, closing call to action, contact band, footer.
- The scheduling side panel (`<dialog>`): a start menu ("How would you like to
  get started?") then a step-by-step guide with a "Step n of t" counter, a
  review screen, and stop screens when someone doesn't fit.
- The elegant serif typography (Cormorant Garamond for display, Belleza for
  labels).

**Colors and imagery: the user's mockup** (`design/mockup.png`): deep forest
green bands, cream/parchment sections, gold accents and gold pill buttons,
lotus ornament, round gold "face and globe" emblem.

**Plumbing: Khaleidoscope Health Care** (`lowdifficulty/khaleidoscope-health-care`):
typed content files, `pageMetadata()` and JSON-LD, generated sitemap and
robots, Google Tag Manager loaded after idle with `trackEvent()`, and
`/api/contact` that validates with a honeypot and forwards to
`POST https://rx.center/api/contact?account=<id>`.

## Pages

| Path | Content |
| --- | --- |
| `/` | Home (below) |
| `/about` | Dr. Bokovoy: what the mockup says, plus marked client-to-supply bio |
| `/services` | One-on-one spiritual guidance: what a conversation is like, how to start |
| `/retreats` | Day and weekend retreats: what happens, who it's for, how to ask |
| `/books` | *Authoring the Old Testament: Genesis–Deuteronomy* and other books, outbound links |
| `/network` | The professional network: what it is, how to join or be referred |
| `/contact` | Contact form plus the pop-up's options inline |
| `/privacy-policy`, `/terms-and-conditions` | Plain legal pages for a non-clinic business |

Header nav as in the mockup: About, Services, Network, Retreats, Books,
Contact, plus a gold "Book a Retreat" button that opens the pop-up.

### Home, top to bottom

1. Hero: Dr. Bokovoy at the podium; "Dr. David Bokovoy / CEO & Founder
   soulutions.live / Bringing together scholarship, compassion, and a vision
   for human flourishing." Buttons: "Talk With Dr. Bokovoy" (pop-up) and
   "Discover Our Vision" (scroll).
2. Our Mission with the four pillars: Education & Insight, Therapy & Wellness,
   Retreats & Personal Growth, Professional Network.
3. Quote band (canyon sunset) with Dr. Bokovoy's quote.
4. Retreats feature (mountain hiker image): "Day & Weekend Retreats / Step
   away. Reflect. Reconnect."
5. Three cards: Day Retreats, Weekend Retreats, Books by Dr. Bokovoy.
6. How it works, in three steps (from Design 2): free intro conversation →
   find your path (guidance or retreat) → ongoing journey.
7. Meet your guide (from Design 2).
8. FAQ (from Design 2).
9. Join the Journey band with "Get Involved" (pop-up).
10. Contact band and footer.

## The pop-up

Design 2's side panel, rewritten in React. Start menu:

- **Talk with Dr. Bokovoy**: steps: what's on your heart (choices: finding
  meaning, faith questions, grief or loss, life transition, other) → new or
  returning → how to reach you → review → send.
- **Ask about a retreat**: steps: day or weekend → when (choice of seasons or
  "send me dates") → how many people → how to reach you → review → send.
- **Join the community**: name and email → send.

Every send posts to `/api/contact` with a readable summary in `message`
(e.g. "Retreat inquiry: Weekend, 2 people, spring"), plus `sourcePath` and
`attribution`. Success shows a thank-you view. Errors show inline and keep the
answers.

## Leads and ad tracking

- `/api/contact` forwards to RX Center, account `RX_CENTER_ACCOUNT` (default
  `soulutions-live`). That sub-account must be created in RX Center, with the
  site's domains allowed, before leads arrive. Until then the form shows an
  error and logs `contact.crm_rejected`.
- `AttributionCapture` keeps the latest ad click (utm tags, `gclid`, `gbraid`,
  `wbraid`, `fbclid`, landing path) in localStorage for 30 days; forms send it
  as `attribution`; `parseContact()` passes a cleaned copy through.
- GTM id from `NEXT_PUBLIC_GTM_ID`; nothing loads when unset. On success push
  `lead_intro_request`, `lead_retreat_request` or `lead_community_join` with no
  personal data. Meta Pixel and Google Ads conversions are set up inside GTM.

## Goals

- Looks like the mockup, behaves like Mind Society Design 2, leads work like
  Khaleidoscope.
- Fast on phones: static pages, optimized images, tags after idle.

## Non-goals

- No payments or retreat checkout; retreat booking is an inquiry.
- No blog, CMS or member area at launch.

## Anti-goals

- No medical or mental health treatment claims; "Therapy & Wellness" copy
  speaks of guidance and support.
- No personal data to ad platforms.
- No invented facts about Dr. Bokovoy.

## Approaches considered

1. **Next.js app with Design 2's look and pop-up, Khaleidoscope's plumbing**
   (chosen). Working leads and tracking, maintainable pages.
2. Copy Mind Society's static HTML and hand-edit it. Fastest preview, but
   repeated markup on every page and a separate server piece for leads.
3. Copy Khaleidoscope Design 2 (the user's first pick, replaced by Mind
   Society's Design 2).

## Calls made by the designer (correct any)

- Wordmark text "soulutions.live" to match the domain (the mockup's logo says
  "soulution.live"); the emblem is cropped from the mockup until a vector logo
  arrives.
- Photos cropped from the mockup as placeholders.
- Inner-page details (bio, credentials, retreat prices, dates, locations,
  phone, book links, legal operator name) are marked `TODO(client)` in
  `src/content/`.
- Ads target the US only: no consent banner at launch.
- Legal pages name the operator from `SITE.legalName` (placeholder
  "soulutions.live").

## Left to the builder

- Component breakdown, exact spacing, responsive details.
- Tests for `parseContact()`, attribution helpers and the pop-up's message
  summary.
