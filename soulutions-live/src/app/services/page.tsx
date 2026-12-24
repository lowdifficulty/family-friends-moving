import { PageTemplate } from "@/components/PageTemplate";
import { SERVICES } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/services",
  title: "Spiritual Guidance with Dr. David Bokovoy | soulutions.live",
  description: "One-on-one spiritual guidance with Dr. David Bokovoy. Start with a free introductory conversation about meaning, faith, purpose or loss.",
});

export default function Page() {
  return <PageTemplate content={SERVICES} />;
}
