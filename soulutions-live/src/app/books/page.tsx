import Image from "next/image";
import { ConnectButton } from "@/components/ConnectButton";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageTemplate";
import { BOOK } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  path: "/books",
  title: "Books by Dr. David Bokovoy | soulutions.live",
  description: "Books by Dr. David Bokovoy, including Authoring the Old Testament: Genesis–Deuteronomy. Thoughtful. Insightful. Transformative.",
});

export default function Page() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Book", name: BOOK.title, author: { "@type": "Person", name: SITE.founder }, url: absoluteUrl("/books") }} />
      <PageHero kicker="Books" title="Books by Dr. Bokovoy" intro="Thoughtful. Insightful. Transformative." />
      <section className="d2-sec page-body">
        <div className="d2-wrap">
          <div className="page-section d2-split" style={{ maxWidth: 900, margin: "0 auto" }}>
            <div className="card-img book" style={{ borderRadius: 18, aspectRatio: "4 / 5" }}>
              <Image src={BOOK.image.src} alt={BOOK.image.alt} width={BOOK.image.width} height={BOOK.image.height} sizes="320px" />
            </div>
            <div>
              <span className="d2-kicker">Featured</span>
              <h2>{BOOK.title}</h2>
              <p>{BOOK.text}</p>
              {BOOK.buyUrl ? (
                <a className="d2-btn" href={BOOK.buyUrl} target="_blank" rel="noopener noreferrer">
                  Get the book <Icon name="arrow" size={18} />
                </a>
              ) : (
                <p>
                  <span className="todo">Client to supply: link to buy the book</span>
                </p>
              )}
            </div>
          </div>
          <div className="page-sections" style={{ marginTop: 22 }}>
            <article className="page-section">
              <h2>More writing</h2>
              <p>
                <span className="todo">Client to supply: other books and articles by Dr. Bokovoy</span>
              </p>
            </article>
          </div>
          <div className="d2-center">
            <ConnectButton flow="community" className="d2-btn d2-btn-lg">
              Get updates on new books <Icon name="arrow" size={18} />
            </ConnectButton>
          </div>
        </div>
      </section>
    </>
  );
}
