import { dict, langs } from "@/i18n/dict";
import { LoadingCoffeeBean } from "./LoadingCoffeeBean";

export function LoadingScreen({ initial = false }: { initial?: boolean }) {
  return (
    <div
      className={`dot-loading-screen ${initial ? "dot-loading-screen--boot" : "dot-loading-screen--route"}`}
      role="status"
      aria-live="polite"
    >
      <div className="dot-loading-content">
        <img
          src="/dot-logo.png"
          alt="DOT Concept Bar"
          className="brand-logo dot-loading-logo"
          decoding="async"
          draggable={false}
        />
        <div className="dot-loading-rule" aria-hidden="true">
          <span className="dot-loading-accent" />
        </div>
        <div className="dot-loading-detail">
          <LoadingCoffeeBean />
          <span className="dot-loading-label">
            {langs.map((lang) => (
              <span key={lang} lang={lang === "sr" ? "sr-Latn" : lang} data-loading-lang={lang}>
                {dict[lang].loading}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
