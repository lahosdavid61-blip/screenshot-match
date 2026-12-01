// The only consent cookie records a choice, not an identifier.
export const CONSENT_COOKIE = "dot_consent_v1";
export const CONSENT_EVENT = "dot:consent-settings";
export type ConsentChoice = "accepted" | "necessary";

export function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  try {
    const entry = document.cookie.split(";").map(part => part.trim()).find(part => part.startsWith(CONSENT_COOKIE + "="));
    const value = entry?.slice(CONSENT_COOKIE.length + 1);
    return value === "accepted" || value === "necessary" ? value : null;
  } catch { return null; }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    document.cookie = CONSENT_COOKIE + "=" + choice + "; Path=/; Max-Age=15552000; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
  } catch { /* The current page still respects the choice. */ }
  if (choice === "necessary") {
    try {
      localStorage.removeItem("dot-lang");
      localStorage.removeItem("dot-theme");
    } catch { /* Browser storage unavailable. */ }
  }
}

export function rememberPreference(key: "dot-lang" | "dot-theme", value: string) {
  if (readConsent() !== "accepted") return;
  try { localStorage.setItem(key, value); } catch { /* Keep the in-memory choice. */ }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
