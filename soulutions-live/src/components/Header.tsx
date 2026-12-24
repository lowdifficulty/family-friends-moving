"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { ConnectButton } from "./ConnectButton";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
    <div className="d2-top">
      <div className="d2-wrap d2-top-in">
        <span className="d2-top-tag">Spiritual guidance with Dr. David Bokovoy · every tradition, and none</span>
        <div className="d2-top-links">
          <ConnectButton flow="talk" className="">
            <Icon name="chat" size={15} /> Free first conversation
          </ConnectButton>
          <a className="d2-top-mail" href={`mailto:${SITE.email}`}>
            <Icon name="mail" size={15} /> {SITE.email}
          </a>
        </div>
      </div>
    </div>
    <header className={`d2-header${open ? " open" : ""}`}>
      <div className="d2-wrap d2-head-row">
        <Logo />
        <nav className="d2-nav" id="site-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={path === n.href ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="d2-mobile-only">
              <ConnectButton flow="retreat">Book a Retreat</ConnectButton>
            </li>
          </ul>
        </nav>
        <div className="d2-actions">
          <ConnectButton flow="retreat" className="d2-btn d2-btn-sm">
            Book a Retreat
          </ConnectButton>
          <button type="button" className="d2-menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)} data-menu>
            <Icon name={open ? "close" : "menu"} size={20} />
            <span className="menu-label">Menu</span>
          </button>
        </div>
      </div>
    </header>
    </>
  );
}
