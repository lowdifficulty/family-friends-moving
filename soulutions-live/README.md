# soulutions.live

Website for Dr. David Bokovoy (spiritual guidance, retreats, books). Next.js on Vercel.
Look: Mind Society Design 2 recolored to the client mockup (`design/mockup.png`).
Plumbing: Khaleidoscope Health Care (SEO, Tag Manager, contact forms to RX Center).

## Commands

```
npm install
npm run dev
npm test
npm run build
npm run images   # re-crop placeholder photos from design/mockup.png
```

## Environment variables

| Variable | Default | What it is |
| --- | --- | --- |
| `RX_CENTER_URL` | `https://rx.center` | CRM base URL |
| `RX_CENTER_ACCOUNT` | `soulutions-live` | RX Center sub-account that receives leads |
| `NEXT_PUBLIC_GTM_ID` | unset | Google Tag Manager container; nothing loads when unset |

## Before leads arrive

Create the `soulutions-live` sub-account in RX Center and allow the site's domains on it
(the vercel.app link now, soulutions.live later). Until then forms show "We couldn't send your message".

## Ad tracking

`AttributionCapture` keeps the latest ad click (utm tags, gclid, gbraid, wbraid, fbclid) for 30 days and
every form sends it to RX Center. Successful forms push `lead_intro_request`, `lead_retreat_request`, `lead_contact_message` or
`lead_community_join` to the dataLayer (no personal data). Set up the Meta Pixel and Google Ads conversion
tags inside Tag Manager on those events.

## Going live on soulutions.live

Add `soulutions.live` and `www.soulutions.live` to the Vercel project and point DNS at Vercel. The site
already uses `https://soulutions.live` as its canonical address and keeps `*.vercel.app` out of search.

## Client to supply

Search the code for `TODO(client)`: bio and credentials, retreat dates/prices/locations, phone,
book links, legal operator name, vector logo and real photos.
