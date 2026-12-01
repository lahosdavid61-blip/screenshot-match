import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useBootReady } from "@/hooks/use-boot-ready";
import { useLang } from "@/i18n/LangContext";
import { business } from "@/data/business";
import { EASE, Magnetic } from "./ui";
import { RealCoffeeBeans, type BeanMotionState } from "./DotMotion";

const heroAction = "group inline-flex w-full min-h-11 items-center justify-between gap-3 border px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300";

export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ready = useBootReady();
  const beanArea = useRef<HTMLHeadingElement>(null);
  const [beanMotion, setBeanMotion] = useState<BeanMotionState>("idle");

  useEffect(() => {
    const area = beanArea.current;
    if (!ready || !area || reduce || typeof IntersectionObserver === "undefined") return;
    let inView = false;
    const sync = () => {
      const running = inView && document.visibilityState === "visible";
      setBeanMotion(previous => running ? "running" : previous === "idle" ? "idle" : "paused");
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting;
      sync();
    }, { threshold: 0 });
    observer.observe(area);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ready, reduce]);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120]);
  const init = (d: number) => (reduce ? false : { opacity: 0, y: 20, transition: { delay: d } });
  const [quoteLead, ...quoteRest] = t.hero.line.split(". ");

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden px-5 pt-28 pb-24 md:px-10"
    >
      <div className="mx-auto grid max-w-[1500px] grid-cols-12 gap-4">
        <motion.p
          className="kicker col-span-6"
          initial={init(0)}
          animate={ready || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: reduce ? 0 : 0.9, duration: reduce ? 0 : 0.8, ease: EASE }}
        >
          {t.hero.loc}
        </motion.p>
        <motion.p
          className="kicker col-span-6 text-right"
          initial={init(0)}
          animate={ready || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: reduce ? 0 : 1, duration: reduce ? 0 : 0.8, ease: EASE }}
        >
          46.0988° N — 19.6651° E
        </motion.p>

        <h1 ref={beanArea} className="relative isolate col-span-12 mt-6 md:mt-2">
          <span className="sr-only">DOT Concept Bar — Subotica</span>
          <RealCoffeeBeans motionState={reduce ? "idle" : beanMotion} />
          <span aria-hidden className="relative z-[1] block overflow-hidden">
            <motion.span
              className="block font-display dot-wordmark font-extrabold leading-[0.78] tracking-[-0.08em]"
              initial={reduce ? false : { y: "100%" }}
              animate={ready || reduce ? { y: "0%" } : { y: "100%" }}
              transition={{ duration: reduce ? 0 : 1.05, ease: EASE, delay: reduce ? 0 : 0.08 }}
            >
              DOT
            </motion.span>
          </span>
          <motion.span
            aria-hidden
            style={{ y }}
            className="absolute z-[2] right-[4%] top-[8%] block aspect-square w-[22vw] rounded-full bg-dot-red md:right-[10%] md:w-[13vw]"
            initial={reduce ? false : { scale: 0 }}
            animate={ready || reduce ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: reduce ? 0 : 0.85, ease: EASE, delay: reduce ? 0 : 0.48 }}
          />
          <RealCoffeeBeans foreground motionState={reduce ? "idle" : beanMotion} />
        </h1>

        <div className="col-span-12 mt-6 grid grid-cols-12 items-start gap-6 border-t border-border pt-6 md:gap-4">
          <motion.p
            aria-hidden
            className="col-span-12 font-display text-2xl font-bold uppercase tracking-[0.3em] md:col-span-4 md:text-3xl"
            initial={init(0)}
            animate={ready || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: reduce ? 0 : 1.1, duration: reduce ? 0 : 0.8, ease: EASE }}
          >
            {t.hero.sub}
          </motion.p>
          <motion.p
            className="col-span-12 max-w-md border-l border-primary/50 pl-4 font-display leading-snug md:col-span-4"
            initial={init(0)}
            animate={ready || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: reduce ? 0 : 1.25, duration: reduce ? 0 : 0.8, ease: EASE }}
          >
            <span className="block text-xl font-medium leading-tight md:text-2xl">
              {quoteLead}{quoteRest.length ? "." : ""}
            </span>
            {quoteRest.length > 0 && (
              <span className="mt-2 block text-base leading-snug text-muted-foreground md:text-lg">
                {quoteRest.join(". ")}
              </span>
            )}
          </motion.p>
          <motion.div
            className="col-span-12 flex w-full max-w-[15rem] flex-col gap-2 md:col-span-4 md:ml-auto"
            initial={init(0)}
            animate={ready || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: reduce ? 0 : 0.85, duration: reduce ? 0 : 0.55, ease: EASE }}
          >
            <Magnetic href="#menu" className={`${heroAction} border-primary bg-primary text-primary-foreground hover:border-foreground hover:bg-foreground hover:text-background`}>
              {t.hero.menu}
            </Magnetic>
            <Magnetic href={business.directions} external className={`${heroAction} border-border hover:border-foreground hover:bg-foreground hover:text-background`}>
              {t.hero.dir}
            </Magnetic>
          </motion.div>
        </div>
      </div>
      <a
        href="#about"
        className="kicker absolute bottom-6 left-5 flex items-center gap-3 md:left-10"
      >
        <span className="relative h-10 w-px overflow-hidden bg-border">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-foreground motion-reduce:animate-none" />
        </span>
        {t.hero.scroll}
      </a>
    </section>
  );
}
