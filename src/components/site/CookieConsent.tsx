import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { useLang } from "@/i18n/LangContext";
import { useBootReady } from "@/hooks/use-boot-ready";
import { CONSENT_EVENT, readConsent, saveConsent, rememberPreference, allowsPreference, choiceFromPreferences, type ConsentChoice } from "@/lib/consent";

const THANKS_MS = 2400;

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
  const [hasChoice, setHasChoice] = useState(false);
  const [thanks, setThanks] = useState(false);
  const [language, setLanguage] = useState(false);
  const [appearance, setAppearance] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const trigger = useRef<HTMLElement | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const firstButton = useRef<HTMLButtonElement>(null);
  const focusPanel = useRef(false);
  const copy = t.consent;

  useEffect(() => {
    const saved = readConsent();
    setHasChoice(saved !== null);
    setShow(saved === null);
    setLanguage(allowsPreference("dot-lang", saved));
    setAppearance(allowsPreference("dot-theme", saved));
    const open = () => {
      trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      window.clearTimeout(timer.current);
      setThanks(false);
      const savedChoice = readConsent();
      setLanguage(allowsPreference("dot-lang", savedChoice));
      setAppearance(allowsPreference("dot-theme", savedChoice));
      focusPanel.current = true;
      setShow(true);
    };
    window.addEventListener(CONSENT_EVENT, open);
    return () => {
      window.removeEventListener(CONSENT_EVENT, open);
      window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (ready && show && focusPanel.current) {
      focusPanel.current = false;
      firstButton.current?.focus({ preventScroll: true });
    }
  }, [ready, show]);

  function restoreFocus() {
    const previous = trigger.current;
    trigger.current = null;
    requestAnimationFrame(() => {
      if (previous?.isConnected) previous.focus({ preventScroll: true });
      else {
        const mobileTrigger = document.querySelector<HTMLButtonElement>("[data-dot-mobile-consent]");
        if (mobileTrigger && mobileTrigger.getClientRects().length > 0) mobileTrigger.focus({ preventScroll: true });
        else launcher.current?.focus({ preventScroll: true });
      }
    });
  }

  function reopen() {
    trigger.current = launcher.current;
    window.clearTimeout(timer.current);
    setThanks(false);
    const saved = readConsent();
    setLanguage(allowsPreference("dot-lang", saved));
    setAppearance(allowsPreference("dot-theme", saved));
    focusPanel.current = true;
    setShow(true);
  }

  function closeSettings() {
    setShow(false);
    restoreFocus();
  }

  function choose(choice: ConsentChoice) {
    saveConsent(choice);
    if (allowsPreference("dot-lang", choice)) rememberPreference("dot-lang", lang);
    if (allowsPreference("dot-theme", choice)) rememberPreference("dot-theme", document.documentElement.dataset.theme ?? "emerald");
    setHasChoice(true);
    setShow(false);
    // Equal acknowledgement for all decisions; never reward only acceptance.
    setThanks(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setThanks(false), THANKS_MS);
    restoreFocus();
  }

  function dismissThanks() {
    window.clearTimeout(timer.current);
    setThanks(false);
  }

  if (!ready || typeof document === "undefined") return null;
  return createPortal(
    <>
      {hasChoice && !show && <button
        ref={launcher}
        type="button"
        onClick={reopen}
        className="dot-consent-launcher"
        aria-label={copy.settings}
        title={copy.settings}
        aria-expanded={false}
      >
        <SlidersHorizontal className="size-5" aria-hidden="true" />
      </button>}
      {show && <section
        aria-label={copy.title}
        className="dot-consent-panel border border-border bg-card text-card-foreground"
        onKeyDown={event => {
          if (event.key === "Escape" && hasChoice) closeSettings();
        }}
      >
        <header className="dot-consent-header">
          <div className="flex min-w-0 items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-dot-red" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold tracking-tight">{copy.title}</h2>
          </div>
          {hasChoice && <button type="button" className="dot-consent-icon" aria-label={copy.close} onClick={closeSettings}><X className="size-4" aria-hidden="true" /></button>}
        </header>
        <div className="dot-consent-body">
          <p className="text-sm leading-relaxed text-muted-foreground">{copy.body}</p>
          <a href="/cookies" className="mt-2 inline-flex min-h-8 items-center text-xs font-semibold underline underline-offset-4">{copy.policy}</a>
          <div className="mt-3 border-y border-border py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold">{copy.necessary}</p>
              <span className="dot-consent-active">{copy.always}</span>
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
                <span className="dot-consent-track" aria-hidden="true"><span className="dot-consent-thumb" /></span>
              </span>
            </label>
            <label className="dot-consent-category">
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{copy.appearance}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{copy.appearanceDetail}</span>
              </span>
              <span className="dot-consent-switch">
                <input type="checkbox" role="switch" checked={appearance} onChange={e => setAppearance(e.target.checked)} className="dot-consent-toggle" />
                <span className="dot-consent-track" aria-hidden="true"><span className="dot-consent-thumb" /></span>
              </span>
            </label>
          </fieldset>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-3 text-xs text-muted-foreground">
            <span>{copy.analytics}: {copy.unused}</span>
            <span>{copy.marketing}: {copy.unused}</span>
          </div>
        </div>
        <div className="dot-consent-actions">
          <button ref={firstButton} type="button" onClick={() => choose("necessary")} className="dot-consent-action">{copy.reject}</button>
          <button type="button" onClick={() => choose("accepted")} className="dot-consent-action">{copy.accept}</button>
          <button type="button" onClick={() => choose(choiceFromPreferences(language, appearance))} className="dot-consent-action dot-consent-save">{copy.save}</button>
        </div>
      </section>}
      {thanks && <div className="dot-consent-feedback">
        <div className="dot-consent-backdrop" aria-hidden="true" />
        <div className="dot-consent-thanks border border-border bg-card text-card-foreground">
          <div role="status" aria-live="polite" aria-atomic="true">
            <LatteHeart />
            <p className="text-2xl font-bold tracking-tight">{copy.thanks}</p>
          </div>
          <button type="button" aria-label={copy.close} onClick={dismissThanks} className="dot-consent-icon dot-consent-thanks-close"><X className="size-4" aria-hidden="true" /></button>
        </div>
      </div>}
    </>,
    document.body,
  );
}
