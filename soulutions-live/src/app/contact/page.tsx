import { ConnectButton } from "@/components/ConnectButton";
import { ContactForm } from "@/components/ContactForm";
import { Icon, type IconName } from "@/components/Icon";
import { PageHero } from "@/components/PageTemplate";
import { FLOWS, type FlowId } from "@/lib/connect-flow";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact | soulutions.live",
  description: "Contact soulutions.live: request a free conversation with Dr. David Bokovoy, ask about a retreat, or join the community.",
});

const OPTIONS: { id: FlowId; icon: IconName }[] = [
  { id: "talk", icon: "chat" },
  { id: "retreat", icon: "mountain" },
  { id: "community", icon: "lotus" },
];

export default function Page() {
  return (
    <>
      <PageHero kicker="Contact" title="Begin the conversation" intro="Choose a path below, or send a message. Dr. Bokovoy's team replies by email." />
      <section className="d2-sec page-body">
        <div className="d2-wrap d2-split" style={{ alignItems: "start" }}>
          <div>
            <h2>How would you like to begin?</h2>
            <ul className="option-list">
              {OPTIONS.map((o) => (
                <li key={o.id}>
                  <ConnectButton flow={o.id} className="sch-option">
                    <span className="sch-ico">
                      <Icon name={o.icon} />
                    </span>
                    <span className="sch-opt-text">
                      <span className="sch-opt-t">{FLOWS[o.id].menuTitle}</span>
                      <span className="sch-opt-d">{FLOWS[o.id].menuText}</span>
                    </span>
                    <Icon name="arrow" size={18} />
                  </ConnectButton>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 24 }}>
              Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              {SITE.phone ? (
                <>
                  <br />
                  Phone: <a href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`}>{SITE.phone}</a>
                </>
              ) : null}
            </p>
            <p className="sch-note">In a crisis? soulutions.live is not an emergency service. Call or text 988, or call 911.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
