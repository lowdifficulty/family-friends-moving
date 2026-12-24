import { JsonLd } from "@/components/JsonLd";
import { PageTemplate } from "@/components/PageTemplate";
import { ABOUT } from "@/content/pages";
import { pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Dr. David Bokovoy | soulutions.live",
  description: "Dr. David Bokovoy, CEO & founder of soulutions.live: scholar, author and spiritual guide bringing together scholarship, compassion, and community.",
});

export default function Page() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <PageTemplate content={ABOUT} />
    </>
  );
}
