import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

/** Round emblem (cropped from the mockup until the client sends a vector logo) with the wordmark. */
export function Logo() {
  return (
    <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
      <Image src="/images/emblem.webp" alt="" width={64} height={64} priority />
      <span>
        <span className="brand-word">{SITE.name}</span>
        <span className="brand-tag">{SITE.tagline}</span>
      </span>
    </Link>
  );
}
