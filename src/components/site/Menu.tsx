import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, X } from "lucide-react";
import { useLang } from "@/i18n/LangContext";
import { menu, menuCategories, type MenuCategory } from "@/data/menu";
import { business } from "@/data/business";
import { EASE, Magnetic, SectionHead, btn } from "./ui";
import { MenuItem } from "./MenuItem";
import { DrinkIllustration, type IllustrationCategory } from "./DrinkIllustration";

const illustrationMap: Record<MenuCategory, IllustrationCategory> = {
  coffee: "coffee", tea: "coffee", soft: "soft", fresh: "fresh",
  wine: "wine", beer: "beer", spirits: "spirits",
};
const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().trim();

export function Menu() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const [cat, setCat] = useState<MenuCategory | "all">("coffee");
  const [query, setQuery] = useState("");
  const cats: (MenuCategory | "all")[] = ["all", ...menuCategories];
  const groups = useMemo(() => {
    const q = normalize(query);
    return menuCategories.map(category => ({
      category,
      items: menu.filter(item => item.category === category &&
        (q || cat === "all" || item.category === cat) &&
        (!q || normalize(t.menu.items[item.id]).includes(q) || normalize(t.menu.cats[category]).includes(q))),
    })).filter(group => group.items.length > 0);
  }, [cat, query, t]);
  // Keep categories intact and balance the two independent columns by their row counts.
  const multi = cat === "all" || Boolean(query.trim());
  const split = groups.length < 2 ? groups.length : groups.slice(1).reduce((best, _, i) => {
    const weight = (g: typeof groups) => g.reduce((sum, x) => sum + x.items.length + 2, 0);
    const diff = (n: number) => Math.abs(weight(groups.slice(0, n)) - weight(groups.slice(n)));
    return diff(i + 1) < diff(best) ? i + 1 : best;
  }, 1);
  const columns = multi && groups.length > 1 ? [groups.slice(0, split), groups.slice(split)] : [groups];
  const active = cat === "all" || query.trim() ? (groups[0]?.category ?? "coffee") : cat;
  return (
    <section id="menu" className="bg-secondary px-5 py-16 text-secondary-foreground md:px-10 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead num="02" kicker={t.menu.kicker} title={t.menu.title} tone="dark" />
        <div className="mt-8 md:mt-12">
          <div className="flex flex-col gap-4 border-b border-ivory/20 pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label={t.menu.kicker} className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {cats.map(c => (
                <button key={c} type="button" aria-pressed={!query.trim() && cat === c}
                  onClick={() => { setCat(c); setQuery(""); }}
                  className={`relative min-h-11 py-2 text-left font-display text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-ivory md:text-base ${!query.trim() && cat === c ? "text-ivory after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary" : "text-ivory/85 hover:text-ivory"}`}>
                  {c === "all" ? t.menu.all : t.menu.cats[c]}
                </button>
              ))}
            </div>
            <div className="flex min-w-0 items-center gap-2 border-b border-ivory/30 pb-2 lg:w-56 lg:shrink-0">
              <Search aria-hidden className="size-4 shrink-0 text-ivory/60" />
              <label htmlFor="menu-search" className="sr-only">{t.menu.search}</label>
              <input id="menu-search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t.menu.search}
                className="w-full min-w-0 bg-transparent text-sm text-ivory outline-none placeholder:text-ivory/75 focus-visible:outline focus-visible:outline-ivory" />
              {query && <button type="button" aria-label={t.menu.clear} onClick={() => setQuery("")} className="flex size-11 items-center justify-center text-ivory hover:text-ivory"><X className="size-4" /></button>}
            </div>
          </div>
          <div className={`mt-6 grid items-start gap-6 ${cat !== "all" && !query.trim() ? "md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-10" : ""}`}>
            {cat !== "all" && !query.trim() && (
              <motion.div key={active} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.25, ease: EASE }} className="hidden md:block">
                <DrinkIllustration category={illustrationMap[active]} label={t.menu.cats[active]} />
              </motion.div>
            )}
            <div aria-live="polite" className={`min-w-0 ${columns.length > 1 ? "grid items-start gap-x-10 gap-y-6 md:grid-cols-2 lg:gap-x-16" : ""}`}>
              {columns.map((column, index) => (
                <div key={index} className="min-w-0 space-y-6 md:space-y-8">
                  <AnimatePresence initial={false}>
                {column.map(group => (
                  <motion.div key={group.category} layout={!reduce} initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.25, ease: EASE }} className="min-w-0">
                    <div className="flex items-baseline justify-between gap-3 border-b border-ivory/35 pb-3">
                      <h3 className="font-display text-lg font-semibold md:text-xl">{t.menu.cats[group.category]}</h3>
                      <span className="text-xs tracking-widest text-ivory/60">RSD</span>
                    </div>
                    <ul>
                      {group.items.map(item => (
                        <li key={item.id}><MenuItem item={item} name={t.menu.items[item.id]} lang={lang} /></li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
                  </AnimatePresence>
                </div>
              ))}
              {groups.length === 0 && <p className="py-6 text-sm text-ivory/70">{t.menu.empty}</p>}
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-4 border-t border-ivory/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ivory/65">{t.menu.note}</p>
            <Magnetic href={business.instagram} external className={btn.lineDark}>Instagram</Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
