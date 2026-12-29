"use client";

import { useEffect, useRef, useState } from "react";
import { AD_SLOTS, ADSENSE_CLIENT } from "@/lib/adsense";
import { getConsent, onConsentChange } from "@/lib/consent";

declare global {
  interface Window {
    adsbygoogle?: object[];
  }
}

const loadAdSense = () => {
  if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  document.head.appendChild(script);
};

/**
 * Keep these units away from the test areas: visitors click there as fast as they can,
 * and accidental ad clicks count as invalid traffic for AdSense.
 */
export function AdUnit({ placement }: { placement: keyof typeof AD_SLOTS }) {
  const slot = AD_SLOTS[placement];
  const [allowed, setAllowed] = useState(false);
  const requested = useRef(false);

  useEffect(() => {
    const update = () => setAllowed(getConsent() === "accepted");
    update();
    return onConsentChange(update);
  }, []);

  useEffect(() => {
    if (!slot || !allowed || requested.current) return;
    requested.current = true;
    loadAdSense();
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }, [slot, allowed]);

  if (!slot || !allowed) return null;

  return (
    <aside className="my-12 max-w-4xl mx-auto" aria-label="Advertisement">
      <p className="text-xs text-gray-500 text-center mb-2">Advertisement</p>
      <ins
        className="adsbygoogle block min-h-[280px]"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
