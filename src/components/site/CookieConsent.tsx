import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LangContext";
import { useBootReady } from "@/hooks/use-boot-ready";
import { CONSENT_EVENT, readConsent, saveConsent, rememberPreference, allowsPreference, choiceFromPreferences, type ConsentChoice } from "@/lib/consent";

function LatteHeart() {
  return (
    <svg viewBox="0 0 150 124" className="dot-latte-art" aria-hidden="true">
      <ellipse cx="72" cy="98" rx="48" ry="10" fill="currentColor" opacity=".12" />
      <ellipse cx="72" cy="65" rx="57" ry="43" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".35" />
      <path d="M111 48c26-13 36 18 9 28l-9 1" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="69" cy="61" r="43" fill="oklch(.93 .025 85)" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="69" cy="61" r="36" fill="oklch(.55 .105 64)" />
      <circle cx="69" cy="61" r="32" fill="none" stroke="oklch(.73 .12 75)" strokeWidth="2" />
      <path className="dot-latte-heart" d="M69 83C61 76 43 65 44 53c1-10 15-15 25-3 10-12 24-7 25 3 1 12-17 23-25 30Z" fill="oklch(.96 .035 90)"/>
      <path className="dot-latte-stem" d="M69 45C67 60 70 70 69 83" stroke="oklch(.76 .10 75)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

export function CookieConsent() {
  const { t, lang } = useLang();
  const ready = useBootReady();
  const [show, setShow] = useState(false);
  const [thanks, setThanks] = useState(false);
  const [language, setLanguage] = useState(false);
  const [appearance, setAppearance] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const trigger = useRef<HTMLElement | null>(null);
  const firstButton = useRef<HTMLButtonElement>(null);
  const copy = t.consent;

  useEffect(() => {
    setShow(readConsent() === null);
    const open = () => {
      trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      window.clearTimeout(timer.current);
      setThanks(false);
      const saved = readConsent();
      setLanguage(allowsPreference("dot-lang", saved));
      setAppearance(allowsPreference("dot-theme", saved));
      setShow(true);
      requestAnimationFrame(() => firstButton.current?.focus());
    };
    window.addEventListener(CONSENT_EVENT, open);
    return () => {
      window.removeEventListener(CONSENT_EVENT, open);
      window.clearTimeout(timer.current);
    };
  }, []);

  function choose(choice: ConsentChoice) {
    saveConsent(choice);
    if (allowsPreference("dot-lang", choice)) rememberPreference("dot-lang", lang);
    if (allowsPreference("dot-theme", choice)) rememberPreference("dot-theme", document.documentElement.dataset.theme ?? "emerald");
    setShow(false);
    // Same neutral acknowledgement for either choice, no pressure to opt in.
    setThanks(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setThanks(false), 2600);
    trigger.current?.focus({ preventScroll: true });
    trigger.current = null;
  }

  if (!ready) return null;
  return (
    <>
      {show && <section aria-label={copy.title} className="dot-consent-panel border border-border bg-card text-card-foreground">
        <h2 className="font-display text-lg font-bold">{copy.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.body}</p>
        <a href="/cookies" className="mt-2 inline-block text-sm underline underline-offset-4">{copy.policy}</a>
        <div className="mt-4 border-y border-border py-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">{copy.necessary}</p>
            <span className="shrink-0 text-xs text-muted-foreground">{copy.always}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{copy.necessaryDetail}</p>
        </div>
        <fieldset className="min-w-0">
          <legend className="sr-only">{copy.options}</legend>
          <label className="dot-consent-category">
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{copy.language}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{copy.languageDetail}</span>
            </span>
            <span className="dot-consent-switch">
              <input type="checkbox" role="switch" checked={language} onChange={e => setLanguage(e.target.checked)} className="dot-consent-toggle" />
              <span className="dot-consent-track" aria-hidden="true">
                <span className="dot-consent-thumb" />
              </span>
            </span>
          </label>
          <label className="dot-consent-category">
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{copy.appearance}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{copy.appearanceDetail}</span>
            </span>
            <span className="dot-consent-switch">
              <input type="checkbox" role="switch" checked={appearance} onChange={e => setAppearance(e.target.checked)} className="dot-consent-toggle" />
              <span className="dot-consent-track" aria-hidden="true">
                <span className="dot-consent-thumb" />
              </span>
            </span>
          </label>
        </fieldset>
        <div className="flex flex-wrap gap-x-4 gap-y-1 border-b border-border py-3 text-xs text-muted-foreground">
          <span>{copy.analytics}: {copy.unused}</span>
          <span>{copy.marketing}: {copy.unused}</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button ref={firstButton} type="button" onClick={() => choose("necessary")} className="dot-consent-action">{copy.reject}</button>
          <button type="button" onClick={() => choose("accepted")} className="dot-consent-action">{copy.accept}</button>
          <button type="button" onClick={() => choose(choiceFromPreferences(language, appearance))} className="dot-consent-action col-span-2">{copy.save}</button>
        </div>
      </section>}
      {thanks && <div role="status" aria-live="polite" className="dot-consent-thanks border border-border bg-card text-card-foreground">
        <LatteHeart />
        <p className="text-2xl font-bold tracking-tight">{copy.thanks}</p>
        <button type="button" aria-label={copy.close} onClick={() => { window.clearTimeout(timer.current); setThanks(false); }} className="dot-consent-close absolute right-2 top-2 flex size-11 items-center justify-center text-lg">×</button>
      </div>}
    </>
  );
}
