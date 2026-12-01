import { LangProvider, useLang } from "@/i18n/LangContext";
import { legalCopy, legalLinks, type LegalKey } from "@/i18n/legal";
import { business } from "@/data/business";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { CookieConsent } from "./CookieConsent";
import { openConsentSettings } from "@/lib/consent";

export function LegalPage({ page }: { page: LegalKey }) {
  return <LangProvider><LegalContent page={page} /></LangProvider>;
}

function LegalContent({ page }: { page: LegalKey }) {
  const { lang, t } = useLang();
  const copy = legalCopy[lang];
  const content = copy.pages[page];
  return (
    <div className="min-h-screen px-5 py-8 md:px-10">
      <header className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <a href="/" className="flex min-h-11 items-center gap-2 font-bold">
          <img src="/dot-logo.png" alt="" className="size-10 object-contain" />
          <span>{copy.home}</span>
        </a>
        <div className="flex flex-wrap items-center gap-2"><LanguageSwitcher /><ThemeSwitcher /></div>
      </header>
      <main id="legal-main" className="mx-auto max-w-3xl py-12">
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">{content.title}</h1>
        <p className="mt-6 border-l-2 border-primary pl-4 text-sm leading-relaxed text-muted-foreground">{copy.draft}</p>
        {content.sections.map(section => (
          <section key={section.heading} className="mt-8">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p className="mt-3 leading-relaxed">{section.text}</p>
          </section>
        ))}
        <section className="mt-8 border-t border-border pt-6">
          <h2 className="text-xl font-semibold">{copy.contact}</h2>
          <address className="mt-3 not-italic leading-relaxed">
            {business.name}<br />{business.street}, {business.postal} {business.city}, {business.country}<br />
            <a href={business.phoneHref} className="underline">{business.phoneDisplay}</a><br />
            <a href={`mailto:${business.email}`} className="break-all underline">{business.email}</a>
          </address>
        </section>
      </main>
      <nav aria-label={copy.navigation} className="mx-auto flex max-w-4xl flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4">
        {legalLinks.map(link => <a key={link.key} href={link.href} aria-current={page === link.key ? "page" : undefined} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{copy.pages[link.key].title}</a>)}
        <button type="button" onClick={openConsentSettings} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{t.consent.settings}</button>
      </nav>
      <CookieConsent />
    </div>
  );
}
