import Link from "next/link";
import { PageHero } from "@/components/PageTemplate";
import { SITE } from "@/lib/site";

export const metadata = { title: "Message not sent | soulutions.live", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageHero kicker="Message not sent" title="We couldn't send your message" intro="Please check your email address and try again, or write to us directly.">
      <div className="d2-btns">
        <Link className="d2-btn" href="/contact">
          Try again
        </Link>
        <a className="d2-btn d2-btn-ghost" href={`mailto:${SITE.email}`}>
          Email {SITE.email}
        </a>
      </div>
    </PageHero>
  );
}
