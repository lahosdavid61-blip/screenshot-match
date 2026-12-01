import { motion, useReducedMotion } from "motion/react";
import { useLang } from "@/i18n/LangContext";
import { business } from "@/data/business";
import { Dot, EASE, Reveal, SectionHead } from "./ui";

export function About() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  return (
    <section id="about" className="px-5 py-24 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead num="01" kicker={t.about.kicker} title={t.about.title} />
        <div className="mt-16 grid grid-cols-12 gap-6 md:mt-24">
          <motion.div
            className="group col-span-12 h-[calc(100svh-7rem)] min-h-72 overflow-hidden md:col-span-6 md:col-start-2 md:h-auto md:min-h-0 md:aspect-[4/5]"
            initial={reduce ? false : { clipPath: "circle(0% at 50% 50%)" }}
            whileInView={{ clipPath: "circle(75% at 50% 50%)" }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1.3, ease: EASE }}
          >
            <img
              src="/dot-street-table-clean.png"
              alt={t.gallery.terrace}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="col-span-12 flex flex-col justify-center md:col-span-4 md:col-start-9">
            <Reveal>
              <p className="text-xl leading-relaxed md:text-2xl">{t.about.body}</p>
            </Reveal>
            <ul className="mt-10 divide-y divide-border border-y border-border">
              {t.about.facts.map((f, i) => (
                <Reveal key={f} delay={i * 0.08}>
                  <li className="flex items-center gap-4 py-4 font-display text-sm font-medium">
                    <Dot className="size-1.5" />
                    {f}
                  </li>
                </Reveal>
              ))}
            </ul>
            <a
              href={business.mapsSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mt-6 self-start font-display text-sm font-semibold"
            >
              {t.about.maps} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
