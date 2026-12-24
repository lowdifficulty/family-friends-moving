import { LegalPage } from "@/components/LegalPage";
import { TERMS, UPDATED } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/terms-and-conditions", title: "Terms and Conditions | soulutions.live", description: "Terms for using the soulutions.live website." });

export default function Page() {
  return <LegalPage title="Terms and Conditions" updated={UPDATED} sections={TERMS} />;
}
