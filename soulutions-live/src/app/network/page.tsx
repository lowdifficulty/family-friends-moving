import { PageTemplate } from "@/components/PageTemplate";
import { NETWORK } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/network",
  title: "Professional Network | soulutions.live",
  description: "The soulutions.live professional network: trusted professionals who share a vision of knowledge, compassion, and community.",
});

export default function Page() {
  return <PageTemplate content={NETWORK} />;
}
