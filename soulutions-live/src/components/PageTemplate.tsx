import Image from "next/image";
import type { ReactNode } from "react";
import type { FlowId } from "@/lib/connect-flow";
import { ConnectButton } from "./ConnectButton";
import { Icon } from "./Icon";

export type Section = { heading: string; body: string[]; list?: string[] };
export type PageContent = {
  kicker: string;
  title: string;
  intro: string;
  image?: { src: string; width: number; height: number; alt: string };
  sections: Section[];
  cta: { label: string; flow: FlowId };
};

/** Text with [[...]] marks shown as a "client to supply" placeholder. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\[\[(.+?)\]\]/);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <span key={i} className="todo">
            Client to supply: {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}

export function PageHero({ kicker, title, intro, image, children }: Pick<PageContent, "kicker" | "title" | "intro" | "image"> & { children?: ReactNode }) {
  return (
    <section className="page-hero gold-edge">
      <div className={`d2-wrap${image ? " page-hero-grid" : ""}`}>
        <div>
          <span className="d2-kicker">{kicker}</span>
          <h1>{title}</h1>
          <div className="ornament ornament-left" aria-hidden="true">
            <Icon name="lotus" size={22} />
          </div>
          <p className="d2-tagline">{intro}</p>
          {children}
        </div>
        {image ? (
          <div className="page-hero-img">
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority sizes="(max-width: 960px) 300px, 380px" />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function PageTemplate({ content, children }: { content: PageContent; children?: ReactNode }) {
  const { cta } = content;
  return (
    <>
      <PageHero {...content}>
        <div className="d2-btns">
          <ConnectButton flow={cta.flow} className="d2-btn d2-btn-lg">
            {cta.label} <Icon name="arrow" size={18} />
          </ConnectButton>
        </div>
      </PageHero>
      <section className="d2-sec page-body">
        <div className="d2-wrap">
          <div className="page-sections">
            {content.sections.map((s) => (
              <article key={s.heading} className="page-section">
                <h2>{s.heading}</h2>
                {s.body.map((b, i) => (
                  <p key={i}>
                    <Rich text={b} />
                  </p>
                ))}
                {s.list ? (
                  <ul>
                    {s.list.map((l) => (
                      <li key={l}>
                        <Rich text={l} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
            {children}
          </div>
          <div className="d2-center">
            <ConnectButton flow={cta.flow} className="d2-btn d2-btn-lg">
              {cta.label} <Icon name="arrow" size={18} />
            </ConnectButton>
          </div>
        </div>
      </section>
    </>
  );
}
