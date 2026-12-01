import { dict, langs } from "@/i18n/dict";

/** The original brand mark is the only visible element of the loading experience. */
export function LoadingScreen({ initial = false }: { initial?: boolean }) {
  return (
    <div
      className={`dot-loading-screen ${initial ? "dot-loading-screen--boot" : "dot-loading-screen--route"}`}
    >
      <img
        src="/dot-logo.png"
        alt=""
        className="brand-logo dot-loading-logo"
        decoding="async"
        fetchPriority="high"
        loading="eager"
        draggable={false}
      />
      {/* Keep the existing LoadingCoffeeBean component independent; intentionally not rendered. */}
      <span className="dot-loading-label sr-only" role="status" aria-live="polite" aria-atomic="true">
        {langs.map((lang) => (
          <span key={lang} lang={lang === "sr" ? "sr-Latn" : lang} data-loading-lang={lang}>
            {dict[lang].loading}
          </span>
        ))}
      </span>
    </div>
  );
}
