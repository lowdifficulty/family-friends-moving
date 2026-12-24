"use client";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/** Pushes a conversion event to Tag Manager. Never pass personal data. */
export function trackEvent(event: string) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event });
}

/**
 * Google Tag Manager, loaded once the page has finished loading and the
 * browser is idle (or on the first interaction), so tags never compete with
 * the page. Nothing loads when NEXT_PUBLIC_GTM_ID is unset.
 */
export function Gtm() {
  useEffect(() => {
    if (!GTM_ID) return;
    let done = false;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const load = () => {
      if (done) return;
      done = true;
      events.forEach((e) => window.removeEventListener(e, load));
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
      document.head.appendChild(s);
    };
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    const idle = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(load, { timeout: 3500 });
      else setTimeout(load, 2500);
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => events.forEach((e) => window.removeEventListener(e, load));
  }, []);
  return null;
}
