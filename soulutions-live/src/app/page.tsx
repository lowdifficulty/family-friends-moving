import Image from "next/image";
import Link from "next/link";
import { ConnectButton } from "@/components/ConnectButton";
import { Icon } from "@/components/Icon";
import { CARDS, FAQ, GUIDE, HERO, JOIN, MISSION, QUOTE, RETREATS, STEPS } from "@/content/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Dr. David Bokovoy | Spiritual Guidance, Retreats & Books | soulutions.live",
  description:
    "Spiritual guidance with Dr. David Bokovoy: free first conversation, day and weekend mountain retreats, and books that explore life's deepest questions.",
});

function Arrow() {
  return <Icon name="arrow" size={18} />;
}

export default function Home() {
  return (
    <>
      <section className="d2-hero gold-edge" aria-labelledby="hero-h">
        <Image className="d2-hero-img" src={HERO.image.src} alt={HERO.image.alt} width={HERO.image.width} height={HERO.image.height} priority sizes="100vw" />
        <div className="d2-wrap d2-hero-in">
          <div className="d2-hero-copy">
            <h1 id="hero-h">{HERO.name}</h1>
            <p className="role">
              {HERO.role[0]}
              <br />
              {HERO.role[1]}
            </p>
            <div className="ornament" aria-hidden="true">
              <Icon name="lotus" size={22} />
            </div>
            <p className="d2-tagline">{HERO.tagline}</p>
            <div className="d2-btns">
              <ConnectButton flow="talk" className="d2-btn d2-btn-lg">
                Talk With Dr. Bokovoy <Arrow />
              </ConnectButton>
              <a href="#mission" className="d2-btn d2-btn-ghost d2-btn-lg">
                Discover Our Vision
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="d2-sec mission" aria-labelledby="mission-h" style={{ scrollMarginTop: 92 }}>
        <div className="d2-wrap">
          <div className="d2-head">
            <h2 id="mission-h">{MISSION.title}</h2>
            <p className="d2-tagline">{MISSION.text}</p>
          </div>
          <ul className="pillars">
            {MISSION.pillars.map((p) => (
              <li key={p.title}>
                <Link href={p.href}>
                  <span className="pillar-ico">
                    <Icon name={p.icon} size={40} />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="quote-band gold-edge" aria-label="A word from Dr. Bokovoy">
        <Image src="/images/day-retreat.webp" alt="" width={800} height={519} sizes="100vw" />
        <div className="d2-wrap">
          <blockquote>
            <p>{QUOTE.text}</p>
            <cite>— {QUOTE.by}</cite>
          </blockquote>
        </div>
      </section>

      <section className="feature gold-edge" aria-labelledby="retreats-h">
        <Image src={RETREATS.image.src} alt={RETREATS.image.alt} width={RETREATS.image.width} height={RETREATS.image.height} sizes="100vw" />
        <div className="d2-wrap d2-hero-in">
          <div className="d2-hero-copy">
            <h2 id="retreats-h">
              {RETREATS.title[0]}
              <br />
              {RETREATS.title[1]}
            </h2>
            <p className="d2-tagline">{RETREATS.tagline}</p>
            <div className="ornament" aria-hidden="true">
              <Icon name="lotus" size={22} />
            </div>
            <p style={{ fontSize: "1.2rem" }}>{RETREATS.text}</p>
            <div className="d2-btns">
              <Link href="/retreats" className="d2-btn d2-btn-lg">
                Explore Retreats <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="d2-sec cards-sec" aria-label="Retreats and books">
        <div className="d2-wrap">
          <div className="cards">
            {CARDS.map((c) => (
              <article key={c.title} className="card">
                <h3>{c.title}</h3>
                <p className="sub">{c.sub}</p>
                <div className={`card-img${c.book ? " book" : ""}`}>
                  <Image src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes="(max-width: 960px) 100vw, 400px" />
                </div>
                <p>{c.text}</p>
                <Link href={c.cta.href} className="d2-btn d2-btn-sm">
                  {c.cta.label} <Arrow />
                </Link>
              </article>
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

      <section className="d2-sec guide-sec" aria-labelledby="guide-h">
        <div className="d2-wrap d2-split d2-split-wide">
          <div>
            <span className="d2-kicker">Your guide</span>
            <h2 id="guide-h">{GUIDE.title}</h2>
            <div className="ornament ornament-left" aria-hidden="true">
              <Icon name="lotus" size={22} />
            </div>
            <p>{GUIDE.text}</p>
            <div className="d2-btns">
              <Link href="/about" className="d2-btn">
                About Dr. Bokovoy <Arrow />
              </Link>
              <Link href="/books" className="d2-link">
                His books <Arrow />
              </Link>
            </div>
          </div>
          <div className="d2-therapist">
            <Image src={HERO.image.src} alt="Dr. David Bokovoy" width={HERO.image.width} height={HERO.image.height} sizes="(max-width: 960px) 100vw, 470px" />
            <div className="d2-therapist-card">
              <h3>{HERO.name}</h3>
              <p className="role-line">CEO &amp; Founder, soulutions.live</p>
              <ul className="check-list">
                {GUIDE.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={16} />
                    {p}
                  </li>
                ))}
              </ul>
              <ConnectButton flow="talk" className="d2-btn d2-btn-sm">
                Talk with him <Arrow />
              </ConnectButton>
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
          <div className="ornament" aria-hidden="true">
            <Icon name="lotus" size={30} />
          </div>
          <h2 id="join-h">{JOIN.title}</h2>
          <p>{JOIN.text}</p>
          <div className="d2-btns d2-btns-center">
            <ConnectButton className="d2-btn d2-btn-lg">
              Get Involved <Arrow />
            </ConnectButton>
          </div>
        </div>
      </section>
    </>
  );
}
