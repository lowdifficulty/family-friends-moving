/** Inner page copy. Nothing here invents facts about Dr. Bokovoy: [[...]] marks what the client supplies. */
import type { PageContent } from "@/components/PageTemplate";

const PORTRAIT = { src: "/images/bokovoy-portrait.webp", width: 1024, height: 1536, alt: "Dr. David Bokovoy smiling on a mountain trail at golden hour" };

export const ABOUT: PageContent = {
  kicker: "About",
  title: "Dr. David Bokovoy",
  intro: "CEO & Founder of soulutions.live. Bringing together scholarship, compassion, and a vision for human flourishing.",
  image: PORTRAIT,
  sections: [
    {
      heading: "A scholar's mind, a guide's heart",
      body: [
        "Dr. David Bokovoy founded soulutions.live to bring together knowledge, compassion, and community for greater healing, understanding, and connection.",
        "He is the author of Authoring the Old Testament: Genesis–Deuteronomy, and he leads day and weekend retreats where people step away, reflect and reconnect.",
        "[[Dr. Bokovoy's background: education, training and the path that led him to this work.]]",
      ],
    },
    {
      heading: "Credentials",
      body: ["[[Degrees, licenses, affiliations and publications to list here.]]"],
    },
    {
      heading: "In his words",
      body: ["\u201cTogether, we can explore life's deepest questions, build resilience, and discover new possibilities.\u201d"],
    },
  ],
  cta: { label: "Talk With Dr. Bokovoy", flow: "talk" },
};

export const SERVICES: PageContent = {
  kicker: "Services",
  title: "Spiritual guidance, one conversation at a time",
  intro: "A place to bring your questions about meaning, faith, purpose and loss, and to be heard by someone who listens deeply.",
  sections: [
    {
      heading: "One-on-one guidance",
      body: [
        "Guidance sessions are unhurried conversations about what matters most to you. People come from every tradition and from none.",
        "Sessions are [[in person, online or both; length and how often]].",
      ],
    },
    {
      heading: "What people bring",
      body: ["You don't need a reason that sounds big enough. People often come with:"],
      list: ["Finding meaning and purpose", "Questions of faith and doubt", "Grief or loss", "A life transition", "A wish to grow and reconnect"],
    },
    {
      heading: "How to start",
      body: [
        "Begin with a free introductory conversation. Tell us a little about what's on your heart, and Dr. Bokovoy's team will reply by email to find a time.",
        "Fees: [[session fees and payment options]].",
      ],
    },
    {
      heading: "What guidance is not",
      body: ["soulutions.live offers spiritual guidance and personal growth. It is not medical or mental health treatment. If you are in crisis, call or text 988, or call 911."],
    },
  ],
  cta: { label: "Request a free conversation", flow: "talk" },
};

export const RETREATS: PageContent = {
  kicker: "Retreats",
  title: "Day & Weekend Retreats",
  intro: "Step away. Reflect. Reconnect. Explore what truly matters in a supportive and inspiring mountain setting.",
  image: { src: "/images/weekend-lodge.webp", width: 800, height: 538, alt: "A timber lodge among pines and mountains" },
  sections: [
    {
      heading: "Day Retreats",
      body: [
        "Find clarity. Rediscover what matters. A full day of guided discussion, reflection, and spiritual exploration.",
        "Where and when: [[location, upcoming dates, start and end times]]. Cost: [[price and what's included]].",
      ],
    },
    {
      heading: "Weekend Retreats",
      body: [
        "Go deeper. Experience more. An immersive weekend of connection, growth, and renewal.",
        "Where and when: [[lodge, upcoming dates]]. Cost: [[price, lodging and meals included]].",
      ],
    },
    {
      heading: "Who retreats are for",
      body: ["Anyone seeking time and space to reflect: on your own, with a partner or friend, or as a group. No experience or particular faith is needed."],
    },
    {
      heading: "How to book",
      body: ["Ask about a retreat and tell us which one, when you'd like to go and how many people. We'll send dates and details by email."],
    },
  ],
  cta: { label: "Ask about a retreat", flow: "retreat" },
};

export const NETWORK: PageContent = {
  kicker: "Professional Network",
  title: "A circle that shares the vision",
  intro: "soulutions.live brings together professionals who believe in knowledge, compassion, and community.",
  sections: [
    {
      heading: "Who's in the network",
      body: ["[[Names, roles and short descriptions of network members and partners.]]"],
    },
    {
      heading: "Referrals",
      body: ["When someone would be better served by another kind of care, Dr. Bokovoy can point them to trusted professionals in the network."],
    },
    {
      heading: "Join the network",
      body: ["Are you a professional who shares this vision? Reach out and tell us about your work."],
    },
  ],
  cta: { label: "Get in touch", flow: "talk" },
};

export const BOOK = {
  title: "Authoring the Old Testament: Genesis–Deuteronomy",
  text: "Dr. Bokovoy's book on how the first five books of the Bible were written.",
  image: { src: "/images/book-cover.webp", width: 420, height: 498, alt: "Cover of Authoring the Old Testament: Genesis–Deuteronomy" },
  /** TODO(client): link to buy the book. */
  buyUrl: null as string | null,
};
