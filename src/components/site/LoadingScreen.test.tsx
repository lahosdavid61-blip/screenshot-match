import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { LoadingScreen } from "./LoadingScreen";
import { finishInitialLoading, loadingBootstrap, MIN_HOME_LOADING_MS, MAX_BOOT_LOADING_MS } from "@/lib/loading";

function start() { new Function(loadingBootstrap)(); }

describe("DOT loading screen", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    window.history.replaceState(null, "", "/");
    for (const attr of ["data-dot-boot", "data-dot-loading-lang", "data-theme", "data-dot-reload", "data-dot-home"]) {
      document.documentElement.removeAttribute(attr);
    }
    vi.stubGlobal("performance", { getEntriesByType: () => [{ type: "navigate" }] });
  });
  afterEach(() => {
    vi.runAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    cleanup();
    window.history.replaceState(null, "", "/");
  });

  it.each(["emerald", "noir", "chalk"])("restores the %s theme before hydration", theme => {
    localStorage.setItem("dot-theme", theme);
    start();
    expect(document.documentElement).toHaveAttribute("data-theme", theme);
  });

  it("shows immediately on first home visit and stays for at least three seconds", async () => {
    start();
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "loading");
    const done = finishInitialLoading();
    await vi.advanceTimersByTimeAsync(MIN_HOME_LOADING_MS - 1);
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "loading");
    await vi.advanceTimersByTimeAsync(1);
    await done;
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("replays on reload and clears the home hash", async () => {
    vi.stubGlobal("performance", { getEntriesByType: () => [{ type: "reload" }] });
    window.history.replaceState(null, "", "/#menu");
    start();
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "loading");
    expect(window.location.hash).toBe("");
    const done = finishInitialLoading();
    await vi.advanceTimersByTimeAsync(MIN_HOME_LOADING_MS);
    await done;
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("waits for a slow image after the minimum time", async () => {
    const image = document.createElement("img");
    let decode: () => void = () => {};
    Object.defineProperty(image, "decode", { value: () => new Promise<void>(resolve => { decode = resolve; }) });
    document.body.append(image);
    try {
      start();
      const done = finishInitialLoading();
      await vi.advanceTimersByTimeAsync(MIN_HOME_LOADING_MS);
      expect(document.documentElement).toHaveAttribute("data-dot-boot", "loading");
      decode();
      await done;
      expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
    } finally { image.remove(); }
  });

  it("does not hold legal pages for three seconds", async () => {
    window.history.replaceState(null, "", "/privacy");
    start();
    await finishInitialLoading();
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("fails open if hydration never completes", () => {
    start();
    vi.advanceTimersByTime(MAX_BOOT_LOADING_MS);
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("allows keyboard users to access already-rendered content", () => {
    start();
    document.dispatchEvent(new Event("focusin"));
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("uses only the original logo and screen-reader status", () => {
    const { container } = render(<LoadingScreen />);
    expect(screen.getByRole("status")).toHaveClass("sr-only");
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute("src", "/dot-logo.png");
    expect(images[0]).toHaveAttribute("alt", "");
    expect(screen.getByText("Učitavanje")).toBeInTheDocument();
    expect(screen.getByText("Betöltés")).toBeInTheDocument();
    expect(screen.getByText("Loading")).toBeInTheDocument();
  });
});
