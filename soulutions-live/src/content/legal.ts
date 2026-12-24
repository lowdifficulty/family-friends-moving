/** Plain-language legal pages for a non-clinic business. TODO(client): have counsel review. */
import { SITE } from "@/lib/site";

export const UPDATED = "December 24, 2026";

export const PRIVACY: { heading: string; body: string[] }[] = [
  { heading: "Who we are", body: [`This website is run by ${SITE.legalName} ("we", "us"). You can reach us at ${SITE.email}.`] },
  {
    heading: "What we collect",
    body: [
      "When you fill in a form, we collect what you type: your name, email, phone number (if given) and your message or choices.",
      "If you arrive from an ad, your browser stores the ad's campaign details (such as utm tags and click IDs) for up to 30 days, and they are sent with any form you submit so we know which ads help people find us.",
      "We use Google Tag Manager, which may load measurement and advertising tags from Google and Meta. These tags can set cookies and record pages visited and whether a form was sent. We never send your name, email, phone or message to them.",
    ],
  },
  { heading: "How we use it", body: ["To reply to you, to arrange conversations and retreats, to send updates you asked for, and to understand which ads work."] },
  {
    heading: "Who we share it with",
    body: ["Form submissions are stored in our customer relationship system, run by a service provider on our behalf. We do not sell your information."],
  },
  { heading: "Your choices", body: [`You can ask us to see, correct or delete your information, or to stop updates, by emailing ${SITE.email}.`] },
  { heading: "Changes", body: ["We may update this policy. The date at the top shows the latest version."] },
];

export const TERMS: { heading: string; body: string[] }[] = [
  { heading: "Using this site", body: [`By using this website you agree to these terms. The site is run by ${SITE.legalName}.`] },
  {
    heading: "Not medical or emergency care",
    body: [
      "soulutions.live offers spiritual guidance, retreats and educational content. Nothing on this site is medical, psychological or legal advice, diagnosis or treatment. If you are in crisis, call or text 988, or call 911.",
    ],
  },
  { heading: "Retreats and sessions", body: ["Retreat and session details, fees and cancellation terms are confirmed in writing when you book."] },
  { heading: "Content", body: ["Text, images and logos on this site belong to their owners and may not be copied without permission."] },
  { heading: "Links", body: ["We may link to other sites, such as booksellers. We are not responsible for their content."] },
  { heading: "Contact", body: [`Questions about these terms: ${SITE.email}.`] },
];
