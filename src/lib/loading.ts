// Inline before hydration: recover the saved theme, delay showing the loader,
// and fail open if the client bundle cannot initialize. No artificial minimum.
export const loadingBootstrap = `(function () {
  var root = document.documentElement;
  try {
    var theme = localStorage.getItem("dot-theme");
    if (theme === "emerald" || theme === "noir" || theme === "chalk") {
      root.setAttribute("data-theme", theme);
    }
    var lang = localStorage.getItem("dot-lang");
    if (lang === "sr" || lang === "hu" || lang === "en") {
      root.setAttribute("data-dot-loading-lang", lang);
    }
  } catch (_) {}
  if (root.getAttribute("data-dot-boot") === "ready") return;
  root.setAttribute("data-dot-boot", "waiting");
  function dismiss() {
    root.setAttribute("data-dot-boot", "ready");
    document.removeEventListener("focusin", dismiss);
    document.removeEventListener("pointerdown", dismiss);
  }
  document.addEventListener("focusin", dismiss, { once: true });
  document.addEventListener("pointerdown", dismiss, { once: true });
  setTimeout(function () {
    if (root.getAttribute("data-dot-boot") === "waiting") {
      root.setAttribute("data-dot-boot", "loading");
    }
  }, 180);
  setTimeout(dismiss, 5000);
})();`;

export function finishInitialLoading() {
  document.documentElement.setAttribute("data-dot-boot", "ready");
}
