import { LegalPage } from "@/components/LegalPage";
import { PRIVACY, UPDATED } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/privacy-policy", title: "Privacy Policy | soulutions.live", description: "How soulutions.live collects and uses information." });

export default function Page() {
  return <LegalPage title="Privacy Policy" updated={UPDATED} sections={PRIVACY} />;
}
