// Server-rendered bootstrap: restore preferences before paint and show the
// homepage logo immediately. The server never sleeps or waits for browser assets.
export const MIN_HOME_LOADING_MS = 3000;
export const MAX_BOOT_LOADING_MS = 15000;

export const loadingBootstrap = `(function () {
  var root = document.documentElement;
  try {
    var theme = localStorage.getItem("dot-theme");
    if (theme === "emerald" || theme === "noir" || theme === "chalk") root.setAttribute("data-theme", theme);
    var lang = localStorage.getItem("dot-lang");
    if (lang === "sr" || lang === "hu" || lang === "en") root.setAttribute("data-dot-loading-lang", lang);
  } catch (_) {}
  if (root.getAttribute("data-dot-boot") === "ready") return;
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
  // A keyboard user who focuses actual content can skip the decorative gate.
  document.addEventListener("focusin", dismiss, { once: true });
  if (!home && !reload) setTimeout(function () {
    if (root.getAttribute("data-dot-boot") === "waiting") root.setAttribute("data-dot-boot", "loading");
  }, 180);
  setTimeout(dismiss, home ? ${MAX_BOOT_LOADING_MS} : 5000);
})();`;

function readyImage(image: HTMLImageElement): Promise<void> {
  // Also cover a lazy image introduced by a future homepage section.
  image.loading = "eager";
  if (typeof image.decode === "function") {
    return image.decode().then(() => undefined, () => undefined);
  }
  if (image.complete) return Promise.resolve();
  return new Promise(resolve => {
    const settle = () => {
      image.removeEventListener("load", settle);
      image.removeEventListener("error", settle);
      resolve();
    };
    image.addEventListener("load", settle, { once: true });
    image.addEventListener("error", settle, { once: true });
  });
}

function delay(ms: number) {
  return new Promise<void>(resolve => window.setTimeout(resolve, ms));
}

export async function finishInitialLoading() {
  const root = document.documentElement;
  if (root.getAttribute("data-dot-boot") === "ready") return;
  if (root.getAttribute("data-dot-home") !== "true") {
    root.setAttribute("data-dot-boot", "ready");
    return;
  }
  // The SSR document has already initiated image/font requests. Decode the
  // actual images (rather than creating duplicate downloads) behind the logo.
  const assets = Promise.allSettled([
    ...Array.from(document.images, readyImage),
    ...(document.fonts ? [document.fonts.ready] : []),
  ]);
  let timeout: number | undefined;
  try {
    await Promise.all([
      delay(MIN_HOME_LOADING_MS),
      Promise.race([assets, new Promise<void>(resolve => {
        timeout = window.setTimeout(resolve, 12000);
      })]),
    ]);
  } finally {
    if (timeout !== undefined) window.clearTimeout(timeout);
    if (root.getAttribute("data-dot-boot") !== "ready") {
      if (root.getAttribute("data-dot-reload") === "true") {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
      root.setAttribute("data-dot-boot", "ready");
    }
  }
}
