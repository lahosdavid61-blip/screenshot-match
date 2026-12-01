import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/i18n/LangContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { EASE } from "./ui";
import { business } from "@/data/business";
import { SlidersHorizontal } from "lucide-react";
import { openConsentSettings } from "@/lib/consent";

const ids = ["home", "about", "menu", "gallery", "events", "reviews", "visit"] as const;

export function Navbar() {
  const { t } = useLang();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => setCompact(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => dialog.current?.querySelector<HTMLElement>("button")?.focus());
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const nodes = Array.from(dialog.current?.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]") ?? []);
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${compact ? "bg-background/95 py-3 backdrop-blur-sm border-b border-border" : "py-6"}`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10"
        >
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight"
          >
            <img
              src="/dot-logo.png"
              alt="DOT Concept Bar"
              className="brand-logo size-10 object-contain"
            />
            DOT
          </a>
          <ul className="hidden items-center gap-8 lg:flex">
            {ids.slice(1).map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="link-line font-display text-sm font-medium">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <ThemeSwitcher />
            <button
              ref={trigger}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.menuOpen}
              aria-expanded={open}
              className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-2 p-2 lg:hidden"
            >
              <span className="h-px w-7 bg-foreground" />
              <span className="h-px w-5 self-end bg-foreground" />
            </button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialog}
            role="dialog"
            aria-label={t.menuOpen}
            aria-modal="true"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-secondary px-6 py-6 text-secondary-foreground"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: EASE }}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-xl font-extrabold">
                <img
                  src="/dot-logo.png"
                  alt="DOT Concept Bar"
                  className="brand-logo size-10 object-contain"
                />
                DOT
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.menuClose}
                className="kicker min-h-11 min-w-11 p-2"
              >
                ✕
              </button>
            </div>
            <ul className="mt-auto space-y-2">
              {ids.map((id, i) => (
                <motion.li
                  key={id}
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 font-display text-3xl font-extrabold md:text-5xl tracking-tight"
                  >
                    <span className="kicker text-ivory/50">0{i + 1}</span>
                    {t.nav[id]}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 border-t border-ivory/20 pt-6">
              <LanguageSwitcher />
              <div className="mt-5">
                <ThemeSwitcher />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="dot-mobile-actions fixed inset-x-0 bottom-0 z-30 grid border-t border-border bg-background/95 backdrop-blur-sm md:hidden">
        <a href="#menu" className="dot-mobile-action kicker border-r border-border">
          {t.nav.menu}
        </a>
        <a
          href={business.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="dot-mobile-action kicker border-r border-border"
        >
          {t.visit.dir}
        </a>
        <a href={business.phoneHref} className="dot-mobile-action kicker border-r border-border">
          {t.visit.call}
        </a>
        <button
          type="button"
          data-dot-mobile-consent
          onClick={openConsentSettings}
          aria-label={t.consent.settings}
          title={t.consent.settings}
          className="dot-mobile-cookie"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
