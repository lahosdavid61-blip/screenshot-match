// Server-rendered bootstrap: no artificial server or hydration delay.
export const HOME_LOADING_MS = 2000;
export const HOME_FADE_MS = 200;

export const loadingBootstrap = `(function () {
  var root = document.documentElement;
  try {
    var consentEntry = document.cookie.split(";").map(function (part) { return part.trim(); }).find(function (part) { return part.indexOf("dot_consent_v2=") === 0; });
    var choice = consentEntry ? consentEntry.slice("dot_consent_v2=".length) : "";
    var theme = choice === "accepted" || choice === "theme" ? localStorage.getItem("dot-theme") : null;
    if (theme === "emerald" || theme === "noir" || theme === "chalk") root.setAttribute("data-theme", theme);
    var lang = choice === "accepted" || choice === "language" ? localStorage.getItem("dot-lang") : null;
    if (lang === "sr" || lang === "hu" || lang === "en") root.setAttribute("data-dot-loading-lang", lang);
  } catch (_) {}
  if (root.hasAttribute("data-dot-boot")) return;
  var home = location.pathname === "/";
  var nav = window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  var reload = nav && nav.type === "reload";
  if (home) root.setAttribute("data-dot-home", "true");
  if (reload) {
    root.setAttribute("data-dot-reload", "true");
    if (home) {
      history.scrollRestoration = "manual";
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo(0, 0);
    }
  }
  root.setAttribute("data-dot-boot", home || reload ? "loading" : "waiting");
  function dismiss() {
    root.setAttribute("data-dot-boot", "ready");
    document.removeEventListener("focusin", dismiss);
  }
  document.addEventListener("focusin", dismiss, { once: true });
  if (!home && !reload) setTimeout(function () {
    if (root.getAttribute("data-dot-boot") === "waiting") root.setAttribute("data-dot-boot", "loading");
  }, 180);
  if (!home) setTimeout(dismiss, 2000);
})();`;

// Placed immediately after the SSR logo in the body. The deadline is independent
// of hydration, image decoding, fonts and network speed. Fade is inside 2 s.
export const loadingClock = `(function () {
  var root = document.documentElement;
  if (root.getAttribute("data-dot-home") !== "true" || root.getAttribute("data-dot-boot") !== "loading") return;
  if (root.hasAttribute("data-dot-clock")) return;
  root.setAttribute("data-dot-clock", "started");
  setTimeout(function () {
    if (root.getAttribute("data-dot-boot") === "loading") root.setAttribute("data-dot-boot", "leaving");
  }, ${HOME_LOADING_MS - HOME_FADE_MS});
  setTimeout(function () {
    if (root.getAttribute("data-dot-boot") === "ready") return;
    if (root.getAttribute("data-dot-reload") === "true") window.scrollTo(0, 0);
    root.setAttribute("data-dot-boot", "ready");
  }, ${HOME_LOADING_MS});
})();`;

export function finishInitialLoading() {
  const root = document.documentElement;
  if (root.getAttribute("data-dot-home") !== "true") {
    root.setAttribute("data-dot-boot", "ready");
    return;
  }
  // Warm only eagerly requested images. Offscreen photography remains lazy on
  // mobile and desktop. Image decoding never gates the splash deadline.
  for (const image of Array.from(document.images)) {
    if (image.loading === "lazy" || typeof image.decode !== "function") continue;
    void image.decode().catch(() => undefined);
  }
}
