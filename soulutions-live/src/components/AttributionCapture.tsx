"use client";
import { useEffect } from "react";
import { attributionFromUrl, browserStorage, saveAttribution } from "@/lib/attribution";

/** Remembers the latest ad click for 30 days so every form can send it with the lead. */
export function AttributionCapture() {
  useEffect(() => {
    const a = attributionFromUrl(location.search, location.pathname, document.referrer, location.hostname, new Date());
    if (a) saveAttribution(a, browserStorage());
  }, []);
  return null;
}
