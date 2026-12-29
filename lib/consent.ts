export type ConsentValue = "accepted" | "rejected";

const STORAGE_KEY = "cookie-consent";
const CHANGE_EVENT = "cookie-consent-change";
const OPEN_EVENT = "cookie-consent-open";

export const getConsent = () => localStorage.getItem(STORAGE_KEY) as ConsentValue | null;

export const saveConsent = (value: ConsentValue) => {
  localStorage.setItem(STORAGE_KEY, value);
  localStorage.setItem("cookie-consent-date", new Date().toISOString());
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

export const onConsentChange = (callback: () => void) => {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
};

export const openConsentSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

export const onOpenConsentSettings = (callback: () => void) => {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
};
