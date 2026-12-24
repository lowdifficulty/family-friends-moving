import { PageTemplate } from "@/components/PageTemplate";
import { RETREATS } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/retreats",
  title: "Day & Weekend Spiritual Retreats | soulutions.live",
  description: "Day and weekend mountain retreats with Dr. David Bokovoy. Step away, reflect and reconnect. Ask for upcoming dates.",
});

export default function Page() {
  return <PageTemplate content={RETREATS} />;
}
