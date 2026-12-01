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
  var nav = window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  var reload = nav && nav.type === "reload";
  if (reload) {
    root.setAttribute("data-dot-reload", "true");
    if (location.pathname === "/") {
      history.scrollRestoration = "manual";
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo(0, 0);
    }
  }
  root.setAttribute("data-dot-boot", reload ? "loading" : "waiting");
  function dismiss() {
    root.setAttribute("data-dot-boot", "ready");
    document.removeEventListener("focusin", dismiss);
    document.removeEventListener("pointerdown", dismiss);
  }
  document.addEventListener("focusin", dismiss, { once: true });
  document.addEventListener("pointerdown", dismiss, { once: true });
  if (!reload) setTimeout(function () {
    if (root.getAttribute("data-dot-boot") === "waiting") {
      root.setAttribute("data-dot-boot", "loading");
    }
  }, 180);
  setTimeout(dismiss, 5000);
})();`;

export function finishInitialLoading() {
  const root = document.documentElement;
  if (root.getAttribute("data-dot-boot") === "ready") return;
  const reload = root.getAttribute("data-dot-reload") === "true";
  if (reload && window.location.pathname === "/") window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  const finish = () => root.setAttribute("data-dot-boot", "ready");
  if (reload && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.setTimeout(finish, 450);
  else finish();
}
