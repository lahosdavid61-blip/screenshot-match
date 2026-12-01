// Versioned first-party choice; no visitor identifier or tracking.
export const CONSENT_COOKIE = "dot_consent_v2";
export const CONSENT_EVENT = "dot:consent-settings";
export type ConsentChoice = "accepted" | "necessary" | "language" | "theme";
export type PreferenceKey = "dot-lang" | "dot-theme";

export function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  try {
    const entry = document.cookie.split(";").map(part => part.trim()).find(part => part.startsWith(CONSENT_COOKIE + "="));
    const value = entry?.slice(CONSENT_COOKIE.length + 1);
    return value === "accepted" || value === "necessary" || value === "language" || value === "theme" ? value : null;
  } catch { return null; }
}

export function allowsPreference(key: PreferenceKey, choice = readConsent()) {
  return choice === "accepted" || (key === "dot-lang" ? choice === "language" : choice === "theme");
}

export function choiceFromPreferences(language: boolean, theme: boolean): ConsentChoice {
  return language && theme ? "accepted" : language ? "language" : theme ? "theme" : "necessary";
}

export function saveConsent(choice: ConsentChoice) {
  try {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = CONSENT_COOKIE + "=" + choice + "; Path=/; Max-Age=15552000; SameSite=Lax" + secure;
    document.cookie = "dot_consent_v1=; Path=/; Max-Age=0; SameSite=Lax" + secure;
  } catch { /* The current page remains usable. */ }
  for (const key of ["dot-lang", "dot-theme"] as const) {
    if (!allowsPreference(key, choice)) {
      try { localStorage.removeItem(key); } catch { /* Storage unavailable. */ }
    }
  }
}

export function rememberPreference(key: PreferenceKey, value: string) {
  if (!allowsPreference(key)) return;
  try { localStorage.setItem(key, value); } catch { /* Keep the in-memory choice. */ }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
