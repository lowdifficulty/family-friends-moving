import Link from "next/link";
import { PageHero } from "@/components/PageTemplate";

export const metadata = { title: "Thank you | soulutions.live", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <PageHero kicker="Message sent" title="Thank you" intro="Your message is on its way. Dr. Bokovoy's team will reply by email soon.">
      <div className="d2-btns">
        <Link className="d2-btn" href="/">
          Back to home
        </Link>
      </div>
    </PageHero>
  );
}
