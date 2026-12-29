"use client";

import { openConsentSettings } from "@/lib/consent";

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={openConsentSettings} className="hover:text-cyan-400 transition-colors">
      Cookie Settings
    </button>
  );
}
