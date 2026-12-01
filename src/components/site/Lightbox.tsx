import { useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/i18n/LangContext";
import { gallery } from "@/data/gallery";

export function Lightbox({
  index,
  onChange,
}: {
  index: number | null;
  onChange: (i: number | null) => void;
}) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef(0);
  const n = gallery.length;
  const go = useCallback((d: number) => { if (index !== null) onChange((index + d + n) % n); }, [index, n, onChange]);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      previousFocus.current?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key !== "Tab") return;
      const nodes = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])") ?? []);
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, go, onChange]);

  const shot = index !== null ? gallery[index] : undefined;
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {shot && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.shots[shot.key]}
          className="dot-photo-overlay fixed inset-0 z-[70] flex h-dvh flex-col overflow-hidden p-4 text-white md:p-8"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: reduce ? 1 : 0 }}
          onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? 0)}
          onTouchEnd={(e) => {
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touch.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex shrink-0 items-center justify-between">
            <span className="kicker">
              {String(index! + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button type="button" ref={closeRef} onClick={() => onChange(null)} className="kicker min-h-11 min-w-11 p-2">
              {t.gallery.close} ✕
            </button>
          </div>
          <div className="relative my-4 min-h-0 flex-1 md:my-6">
            <motion.div
              key={shot.id}
              className="flex h-full min-h-0 items-center justify-center"
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              <img
                src={shot.src}
                alt={t.gallery.shots[shot.key]}
                className="max-h-full max-w-full object-contain"
              />
            </motion.div>
          </div>
          <div className="flex shrink-0 justify-between">
            <button type="button" onClick={() => go(-1)} className="kicker min-h-11 min-w-11 p-2">
              ← {t.gallery.prev}
            </button>
            <button type="button" onClick={() => go(1)} className="kicker min-h-11 min-w-11 p-2">
              {t.gallery.next} →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
