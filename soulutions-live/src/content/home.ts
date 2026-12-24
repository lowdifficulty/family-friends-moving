/** Home page copy. Mockup text is used as written; client facts are marked TODO(client). */
import type { IconName } from "@/components/Icon";

export const HERO = {
  name: "Dr. David Bokovoy",
  kicker: "Spiritual guidance with Dr. David Bokovoy",
  title: "Explore life\u2019s deepest questions with a guide by your side",
  lead: "Bringing together scholarship, compassion, and a vision for human flourishing. Start with a free, unhurried conversation about what\u2019s on your heart.",
  chips: ["Free first conversation", "Every tradition, and none", "Day & weekend retreats"],
  image: { src: "/images/bokovoy-hero.webp", width: 1920, height: 1280, alt: "Dr. David Bokovoy smiling warmly in a sunlit study, welcoming you to sit and talk" },
};

export const PORTRAIT = { src: "/images/bokovoy-portrait.webp", width: 1024, height: 1536, alt: "Dr. David Bokovoy smiling on a mountain trail at golden hour" };

/** What brings people to a spiritual guide. Each card opens the free-conversation flow. */
export const SEEKING = {
  kicker: "You don\u2019t have to walk alone",
  title: "What brings people here",
  text: "Whatever you\u2019re carrying, there\u2019s room for it here. People come to Dr. Bokovoy when they\u2019re ready to explore life\u2019s deepest questions.",
  items: [
    { icon: "compass", title: "Searching for meaning", text: "Asking what your life is for, and what truly matters to you now." },
    { icon: "book", title: "Faith in transition", text: "Questioning, deepening or rebuilding your beliefs, without judgement." },
    { icon: "heart", title: "Grief and loss", text: "Finding steadiness and hope after loss, change or disappointment." },
    { icon: "leaf", title: "Feeling disconnected", text: "Reconnecting with yourself, with others and with something greater." },
    { icon: "sun", title: "A new season of life", text: "Moving through change with clarity, resilience and new possibilities." },
  ] satisfies { icon: IconName; title: string; text: string }[],
};

export const MISSION = {
  title: "Our Mission",
  text: "To bring together knowledge, compassion, and community for greater healing, understanding, and connection.",
  pillars: [
    { icon: "book", title: "Education & Insight", text: "Scholarship that opens up life's oldest questions in plain, welcoming language.", href: "/books" },
    { icon: "people", title: "Therapy & Wellness", text: "Compassionate guidance and support for the spirit, at your own pace.", href: "/services" },
    { icon: "lotus", title: "Retreats & Personal Growth", text: "Day and weekend retreats to step away, reflect and reconnect.", href: "/retreats" },
    { icon: "handshake", title: "Professional Network", text: "A circle of trusted professionals who share the same vision.", href: "/network" },
  ] satisfies { icon: IconName; title: string; text: string; href: string }[],
};

export const QUOTE = {
  text: "Together, we can explore life's deepest questions, build resilience, and discover new possibilities.",
  by: "Dr. David Bokovoy",
};

export const RETREATS = {
  kicker: "Day & weekend retreats",
  title: ["Day & Weekend", "Retreats"],
  tagline: "Step away. Reflect. Reconnect.",
  text: "Explore what truly matters in a supportive and inspiring mountain setting.",
  image: { src: "/images/retreat-circle.webp", width: 1536, height: 1024, alt: "A small retreat group talking over tea in a warm mountain lodge" },
};

export const CARDS = [
  {
    title: "Day Retreats",
    sub: "Find clarity. Rediscover what matters.",
    text: "A full day of guided discussion, reflection, and spiritual exploration.",
    image: { src: "/images/day-retreat.webp", width: 800, height: 519, alt: "Red rock mesa above a pine valley at sunset" },
    cta: { label: "Learn More", href: "/retreats" },
  },
  {
    title: "Weekend Retreats",
    sub: "Go deeper. Experience more.",
    text: "An immersive weekend of connection, growth, and renewal.",
    image: { src: "/images/weekend-lodge.webp", width: 800, height: 538, alt: "A warmly lit timber lodge among pines and mountains" },
    cta: { label: "Learn More", href: "/retreats" },
  },
  {
    title: "Books by Dr. Bokovoy",
    sub: "Thoughtful. Insightful. Transformative.",
    text: "Explore Dr. Bokovoy's writings.",
    image: { src: "/images/book-cover.webp", width: 420, height: 498, alt: "Cover of Authoring the Old Testament: Genesis–Deuteronomy" },
    cta: { label: "View His Books", href: "/books" },
    book: true,
  },
];

export const STEPS = [
  { icon: "chat", title: "A free first conversation", text: "Tell us a little about what's on your heart. Dr. Bokovoy's team replies by email to find a time." },
  { icon: "compass", title: "Find your path", text: "One-on-one guidance, a day away, or a full weekend retreat: choose what fits your season of life." },
  { icon: "sun", title: "Continue the journey", text: "Keep growing with ongoing conversations, retreats, books and a community that walks with you." },
] satisfies { icon: IconName; title: string; text: string }[];

export const GUIDE = {
  title: "Meet your guide",
  text: "Dr. David Bokovoy brings together scholarship, compassion, and a vision for human flourishing. He is the author of Authoring the Old Testament: Genesis–Deuteronomy and the founder of soulutions.live.",
  // TODO(client): credentials and background for the bullet list.
  points: ["Scholar and author", "Founder and CEO of soulutions.live", "Leads day and weekend retreats"],
};

export const FAQ = [
  {
    q: "What is spiritual guidance?",
    a: "Spiritual guidance is a conversation about meaning, faith, purpose and the questions that matter most to you. It is a space to reflect with someone who listens carefully and draws on deep knowledge of the world's spiritual traditions.",
  },
  {
    q: "Do I need to be religious?",
    a: "No. People come from every tradition and from none. All that's needed is a willingness to explore.",
  },
  {
    q: "What happens in a first conversation?",
    a: "You share what brought you here, ask any questions you have, and together you decide whether guidance, a retreat, or both would serve you best. There's no obligation.",
  },
  {
    q: "Where are retreats held?",
    a: "Retreats take place in a peaceful mountain setting. Ask about a retreat and we'll send locations and upcoming dates.", // TODO(client): name the locations.
  },
  {
    q: "Is this therapy or medical care?",
    a: "No. soulutions.live offers spiritual guidance and personal growth, not diagnosis or treatment. If you are in crisis, call or text 988.",
  },
];

export const JOIN = {
  kicker: "Join the journey",
  title: "You don\u2019t have to find the answers alone",
  text: "Whether you're seeking a retreat, a book, or deeper understanding, soulutions.live is here to support you.",
};
