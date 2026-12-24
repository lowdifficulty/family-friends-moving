import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { ConnectButton } from "./ConnectButton";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="d2-footer">
      <div className="d2-wrap">
        <div className="d2-foot-grid">
          <div className="d2-foot-brand">
            <Logo light />
            <p>Bringing together scholarship, compassion, and a vision for human flourishing.</p>
            <ConnectButton flow="community" className="d2-btn d2-btn-ghost">
              Join Our Community <Icon name="arrow" size={18} />
            </ConnectButton>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              {SITE.phone ? (
                <li>
                  <a href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`}>{SITE.phone}</a>
                </li>
              ) : null}
              <li>
                <ConnectButton flow="talk" className="">
                  Talk with Dr. Bokovoy
                </ConnectButton>
              </li>
              <li>
                <ConnectButton flow="retreat" className="">
                  Ask about a retreat
                </ConnectButton>
              </li>
            </ul>
          </div>
          <div className="d2-foot-help">
            <h3>Need help right now?</h3>
            <p>
              soulutions.live offers spiritual guidance, not emergency or medical care. If you are in crisis, call or text <a href="tel:988">988</a> (Suicide &amp; Crisis
              Lifeline) or call <a href="tel:911">911</a>.
            </p>
          </div>
        </div>
        <div className="d2-foot-legal">
          <span>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </span>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
