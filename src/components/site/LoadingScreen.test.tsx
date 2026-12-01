import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { LoadingScreen } from "./LoadingScreen";
import { finishInitialLoading, loadingBootstrap, loadingClock, HOME_LOADING_MS, HOME_FADE_MS } from "@/lib/loading";

function start() {
  new Function(loadingBootstrap)();
  new Function(loadingClock)();
}
const state = () => document.documentElement.getAttribute("data-dot-boot");

describe("DOT fixed startup screen", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    document.cookie = "dot_consent_v2=; Path=/; Max-Age=0";
    window.history.replaceState(null, "", "/");
    for (const attr of ["data-dot-boot", "data-dot-loading-lang", "data-theme", "data-dot-reload", "data-dot-home", "data-dot-clock"]) document.documentElement.removeAttribute(attr);
    vi.stubGlobal("performance", { getEntriesByType: () => [{ type: "navigate" }] });
  });
  afterEach(() => {
    vi.runAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    cleanup();
    document.cookie = "dot_consent_v2=; Path=/; Max-Age=0";
    window.history.replaceState(null, "", "/");
  });

  it.each(["emerald", "noir", "chalk"])("restores the %s theme", theme => {
    document.cookie = "dot_consent_v2=accepted; Path=/";
    localStorage.setItem("dot-theme", theme);
    start();
    expect(document.documentElement).toHaveAttribute("data-theme", theme);
  });

  it("includes fade in the fixed two-second deadline, without hydration", () => {
    start();
    expect(state()).toBe("loading");
    vi.advanceTimersByTime(HOME_LOADING_MS - HOME_FADE_MS - 1);
    expect(state()).toBe("loading");
    vi.advanceTimersByTime(1);
    expect(state()).toBe("leaving");
    vi.advanceTimersByTime(HOME_FADE_MS);
    expect(state()).toBe("ready");
  });

  it("does not wait for a slow eager image or force lazy images", () => {
    const image = document.createElement("img");
    const lazy = document.createElement("img");
    image.loading = "eager";
    lazy.loading = "lazy";
    const decode = vi.fn(() => new Promise<void>(() => {}));
    Object.defineProperty(image, "decode", { value: decode });
    Object.defineProperty(lazy, "decode", { value: decode });
    document.body.append(image, lazy);
    try {
      start();
      finishInitialLoading();
      expect(decode).toHaveBeenCalledTimes(1);
      expect(lazy.loading).toBe("lazy");
      vi.advanceTimersByTime(2000);
      expect(state()).toBe("ready");
    } finally { image.remove(); lazy.remove(); }
  });

  it("does not restart the deadline at late hydration", () => {
    start();
    vi.advanceTimersByTime(1900);
    finishInitialLoading();
    vi.advanceTimersByTime(100);
    expect(state()).toBe("ready");
  });

  it("replays on reload and removes the home hash", () => {
    vi.stubGlobal("performance", { getEntriesByType: () => [{ type: "reload" }] });
    window.history.replaceState(null, "", "/#menu");
    start();
    expect(window.location.hash).toBe("");
    expect(state()).toBe("loading");
    vi.advanceTimersByTime(2000);
    expect(state()).toBe("ready");
  });

  it("does not hold a legal page after hydration", () => {
    window.history.replaceState(null, "", "/privacy");
    start();
    finishInitialLoading();
    expect(state()).toBe("ready");
  });

  it("allows a keyboard user to skip the splash", () => {
    start();
    document.dispatchEvent(new Event("focusin"));
    expect(state()).toBe("ready");
  });

  it("renders only the original logo and accessible status", () => {
    const { container } = render(<LoadingScreen />);
    expect(screen.getByRole("status")).toHaveClass("sr-only");
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute("src", "/dot-logo.png");
    expect(images[0]).toHaveAttribute("alt", "");
  });
});
