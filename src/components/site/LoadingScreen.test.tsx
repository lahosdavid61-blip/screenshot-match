import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { LoadingScreen } from "./LoadingScreen";
import { finishInitialLoading, loadingBootstrap } from "@/lib/loading";

function start() {
  // Execute the exact server-rendered initialization script.
  new Function(loadingBootstrap)();
}

describe("DOT loading screen", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    document.documentElement.removeAttribute("data-dot-boot");
    document.documentElement.removeAttribute("data-dot-loading-lang");
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-dot-reload");
    vi.stubGlobal("performance", { getEntriesByType: () => [{ type: "navigate" }] });
  });

  afterEach(() => {
    vi.runAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    cleanup();
  });

  it.each(["emerald", "noir", "chalk"])("restores the %s theme before hydration", (theme) => {
    localStorage.setItem("dot-theme", theme);
    start();
    expect(document.documentElement).toHaveAttribute("data-theme", theme);
  });

  it("replays the logo on reload and clears the home hash", () => {
    vi.stubGlobal("performance", { getEntriesByType: () => [{ type: "reload" }] });
    window.history.replaceState(null, "", "/#menu");
    start();
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "loading");
    expect(window.location.hash).toBe("");
    finishInitialLoading();
    vi.advanceTimersByTime(450);
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("does not show the loader for fast initialization", () => {
    start();
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "waiting");
    finishInitialLoading();
    vi.advanceTimersByTime(180);
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("shows during slow initialization and releases immediately on readiness", () => {
    start();
    vi.advanceTimersByTime(180);
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "loading");
    finishInitialLoading();
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("fails open if hydration never completes", () => {
    start();
    vi.advanceTimersByTime(5000);
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("preserves keyboard and pointer access to the server-rendered page", () => {
    start();
    vi.advanceTimersByTime(180);
    document.dispatchEvent(new Event("focusin"));
    expect(document.documentElement).toHaveAttribute("data-dot-boot", "ready");
  });

  it("uses the existing logo and localized status labels", () => {
    const { container } = render(<LoadingScreen />);
    expect(screen.getByRole("status")).toHaveClass("sr-only");
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute("src", "/dot-logo.png");
    expect(images[0]).toHaveAttribute("alt", "");
    expect(container.querySelector(".dot-loading-rule")).toBeNull();
    expect(container.querySelector(".dot-loading-bean")).toBeNull();
    expect(screen.getByText("Učitavanje")).toBeInTheDocument();
    expect(screen.getByText("Betöltés")).toBeInTheDocument();
    expect(screen.getByText("Loading")).toBeInTheDocument();
  });
});
