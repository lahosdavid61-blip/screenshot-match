import { motion, useReducedMotion } from "motion/react";
import { useLang } from "@/i18n/LangContext";
import { business } from "@/data/business";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { EASE } from "./ui";
import { legalLinks, legalCopy } from "@/i18n/legal";
import { openConsentSettings } from "@/lib/consent";

export function Footer() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const b = business;
  return (
    <footer className="overflow-hidden bg-secondary px-5 pt-20 pb-8 text-secondary-foreground md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-12 gap-6 font-display text-sm">
          <div className="col-span-6 md:col-span-3">
            {b.street}
            <br />
            {b.postal} {b.city}, {b.country}
          </div>
          <div className="col-span-6 md:col-span-3">
            <a className="link-line" href={b.phoneHref}>
              {b.phoneDisplay}
            </a>
            <br />
            <a className="link-line" href={`mailto:${b.email}`}>
              {b.email}
            </a>
          </div>
          <div className="col-span-6 md:col-span-3">
            <a className="link-line" href={b.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <br />
            <a className="link-line" href="#hours">
              {t.footer.hours}
            </a>
          </div>
          <div className="col-span-6 md:col-span-3 md:justify-self-end">
            <LanguageSwitcher />
          </div>
        </div>
        <div className="relative mt-16 flex items-end">
          <p
            aria-hidden
            className="font-display text-[38vw] font-extrabold leading-[0.75] tracking-[-0.08em]"
          >
            DOT
          </p>
          <motion.span
            aria-hidden
            className="mb-[3vw] ml-[1vw] block aspect-square w-[7vw] rounded-full bg-dot-red"
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          />
        </div>
        <p className="mt-8 border-t border-ivory/20 pt-6 text-xs text-ivory/60">
          © {new Date().getFullYear()} DOT Concept Bar, Subotica. {t.footer.rights}
        </p>
        <nav aria-label={legalCopy[lang].navigation} className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {legalLinks.map(({ key, href }) => <a key={key} href={href} className="inline-flex min-h-11 items-center underline underline-offset-4">{legalCopy[lang].pages[key].title}</a>)}
          <button type="button" onClick={openConsentSettings} className="inline-flex min-h-11 items-center underline underline-offset-4">{t.consent.settings}</button>
        </nav>
        <p className="mt-4 text-xs text-ivory/85">
          <a
            href="https://github.com/dont-text-me/RoastedCoffeeDefectDataset"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Coffee beans — RoastedCoffeeDefectDataset
          </a>
          {" · "}
          <a
            href="/beans/LICENSE.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Apache 2.0
          </a>
        </p>
      </div>
    </footer>
  );
}
