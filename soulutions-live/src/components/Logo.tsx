import Link from "next/link";
import { SITE } from "@/lib/site";
import { Icon } from "./Icon";

/** Wordmark in Design 2's style. Swap in the client's vector logo when it arrives. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`brand${light ? " brand-light" : ""}`} aria-label={`${SITE.name} home`}>
      <span className="brand-mark" aria-hidden="true">
        <Icon name="lotus" size={24} />
      </span>
      <span>
        <span className="brand-word">{SITE.name}</span>
        <span className="brand-tag">Spiritual guidance &amp; retreats</span>
      </span>
    </Link>
  );
}
