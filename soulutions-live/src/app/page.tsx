import Image from "next/image";
import Link from "next/link";
import { ConnectButton } from "@/components/ConnectButton";
import { Icon } from "@/components/Icon";
import { CARDS, FAQ, GUIDE, HERO, JOIN, MISSION, PORTRAIT, QUOTE, RETREATS, SEEKING, STEPS } from "@/content/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Dr. David Bokovoy | Spiritual Guidance, Retreats & Books | soulutions.live",
  description:
    "Spiritual guidance with Dr. David Bokovoy: a free first conversation, day and weekend mountain retreats, and books that explore life's deepest questions.",
});

function Arrow() {
  return <Icon name="arrow" size={18} />;
}

const [DAY, WEEKEND, BOOK] = CARDS;

export default function Home() {
  return (
    <>
      <section className="d2-hero" aria-labelledby="hero-h">
        <Image className="d2-hero-img" src={HERO.image.src} alt={HERO.image.alt} width={HERO.image.width} height={HERO.image.height} priority sizes="100vw" />
        <div className="d2-wrap d2-hero-in">
          <span className="d2-kicker">{HERO.kicker}</span>
          <h1 id="hero-h">{HERO.title}</h1>
          <p className="d2-lead">{HERO.lead}</p>
          <div className="d2-btns">
            <ConnectButton flow="talk" className="d2-btn d2-btn-light d2-btn-lg">
              Talk With Dr. Bokovoy <Arrow />
            </ConnectButton>
            <Link href="/retreats" className="d2-btn d2-btn-ghost d2-btn-lg">
              Explore Retreats
            </Link>
          </div>
          <ul className="d2-chips">
            {HERO.chips.map((c) => (
              <li key={c}>
                <Icon name="check" size={16} />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="d2-sec d2-services" aria-labelledby="seek-h">
        <div className="d2-wrap">
          <div className="d2-head">
            <span className="d2-kicker">{SEEKING.kicker}</span>
            <h2 id="seek-h">{SEEKING.title}</h2>
            <p>{SEEKING.text}</p>
          </div>
          <div className="d2-svc-grid">
            {SEEKING.items.map((s) => (
              <ConnectButton key={s.title} flow="talk" className="d2-svc">
                <span className="d2-svc-ico">
                  <Icon name={s.icon} size={28} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="d2-more">
                  Talk it through <Icon name="arrow" size={16} />
                </span>
              </ConnectButton>
            ))}
            <ConnectButton flow="talk" className="d2-svc d2-svc-dark">
              <span className="d2-svc-ico">
                <Icon name="chat" size={28} />
              </span>
              <h3>Not sure where to start?</h3>
              <p>That&apos;s completely okay. Tell us a little about what&apos;s on your heart, and we&apos;ll help you find the next gentle step.</p>
              <span className="d2-more">
                Start a free conversation <Icon name="arrow" size={16} />
              </span>
            </ConnectButton>
          </div>
        </div>
      </section>

      <section className="d2-sec d2-welcome" aria-labelledby="guide-h">
        <div className="d2-wrap d2-split">
          <div className="d2-media">
            <Image src={PORTRAIT.src} alt={PORTRAIT.alt} width={PORTRAIT.width} height={PORTRAIT.height} sizes="(max-width: 960px) 90vw, 480px" />
          </div>
          <div>
            <span className="d2-kicker">Meet your guide</span>
            <h2 id="guide-h">Dr. David Bokovoy</h2>
            <p>{GUIDE.text}</p>
            <ul className="check-list">
              {GUIDE.points.map((p) => (
                <li key={p}>
                  <Icon name="check" size={16} />
                  {p}
                </li>
              ))}
            </ul>
            <blockquote className="d2-quote">
              <p>&ldquo;{QUOTE.text}&rdquo;</p>
              <cite>{QUOTE.by}</cite>
            </blockquote>
            <div className="d2-btns">
              <ConnectButton flow="talk" className="d2-btn">
                Talk With Dr. Bokovoy <Arrow />
              </ConnectButton>
              <Link href="/about" className="d2-link">
                About Dr. Bokovoy <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="d2-sec d2-approach" aria-labelledby="mission-h">
        <div className="d2-wrap">
          <div className="d2-head">
            <span className="d2-kicker">{MISSION.title}</span>
            <h2 id="mission-h">Knowledge, compassion and community</h2>
            <p>{MISSION.text}</p>
          </div>
          <ul className="d2-values">
            {MISSION.pillars.map((p, i) => (
              <li key={p.title}>
                <Link href={p.href}>
                  <span className="d2-num">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="d2-sec d2-retreats" aria-labelledby="retreats-h">
        <div className="d2-wrap">
          <div className="d2-split d2-split-wide" style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}>
            <div>
              <span className="d2-kicker">{RETREATS.kicker}</span>
              <h2 id="retreats-h">{RETREATS.tagline}</h2>
              <p>{RETREATS.text}</p>
              <p>Small groups, guided discussion and quiet time in the mountains, with space to listen, share and simply be.</p>
              <div className="d2-btns">
                <Link href="/retreats" className="d2-btn">
                  Explore Retreats <Arrow />
                </Link>
                <ConnectButton flow="retreat" className="d2-link">
                  Ask about dates <Arrow />
                </ConnectButton>
              </div>
            </div>
            <div className="d2-feature-img">
              <Image src={RETREATS.image.src} alt={RETREATS.image.alt} width={RETREATS.image.width} height={RETREATS.image.height} sizes="(max-width: 960px) 100vw, 560px" />
            </div>
          </div>
          <div className="d2-loc-grid">
            {[DAY, WEEKEND].map((c) => (
              <Link key={c.title} href={c.cta.href} className="d2-loc">
                <div className="d2-loc-img">
                  <Image src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes="(max-width: 960px) 100vw, 600px" />
                </div>
                <div className="d2-loc-body">
                  <h3>{c.title}</h3>
                  <p className="sub">{c.sub}</p>
                  <p>{c.text}</p>
                  <span className="d2-more">
                    {c.cta.label} <Icon name="arrow" size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="d2-sec d2-start" aria-labelledby="steps-h">
        <div className="d2-wrap">
          <div className="d2-head">
            <span className="d2-kicker">Getting started</span>
            <h2 id="steps-h">How does it work?</h2>
            <p>Three simple steps, at whatever pace feels right.</p>
          </div>
          <ol className="d2-steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="d2-step-no" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="d2-step-ico">
                  <Icon name={s.icon} size={28} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="d2-center">
            <ConnectButton flow="talk" className="d2-btn d2-btn-lg">
              Start with a free conversation <Arrow />
            </ConnectButton>
          </div>
        </div>
      </section>

      <section className="d2-sec d2-books" aria-labelledby="books-h">
        <div className="d2-wrap d2-split">
          <div className="d2-book">
            <Image src={BOOK.image.src} alt={BOOK.image.alt} width={BOOK.image.width} height={BOOK.image.height} sizes="300px" />
          </div>
          <div>
            <span className="d2-kicker">Books by Dr. Bokovoy</span>
            <h2 id="books-h">{BOOK.sub}</h2>
            <p>{BOOK.text} His scholarship opens up life&apos;s oldest questions in plain, welcoming language, for readers of every tradition and none.</p>
            <div className="d2-btns">
              <Link href={BOOK.cta.href} className="d2-btn">
                {BOOK.cta.label} <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="d2-sec d2-faq-sec" aria-labelledby="faq-h">
        <div className="d2-wrap">
          <div className="d2-head">
            <span className="d2-kicker">Questions</span>
            <h2 id="faq-h">Frequently asked questions</h2>
          </div>
          <div className="d2-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <div className="answer">
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="d2-cta" aria-labelledby="join-h">
        <Image src="/images/weekend-lodge.webp" alt="" width={800} height={538} sizes="100vw" />
        <div className="d2-wrap d2-cta-in">
          <span className="d2-kicker">{JOIN.kicker}</span>
          <h2 id="join-h">{JOIN.title}</h2>
          <p>{JOIN.text}</p>
          <div className="d2-btns d2-btns-center">
            <ConnectButton flow="talk" className="d2-btn d2-btn-light d2-btn-lg">
              Talk With Dr. Bokovoy <Arrow />
            </ConnectButton>
            <ConnectButton flow="community" className="d2-btn d2-btn-ghost d2-btn-lg">
              Join Our Community
            </ConnectButton>
          </div>
        </div>
      </section>
    </>
  );
}
