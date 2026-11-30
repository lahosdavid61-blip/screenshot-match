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
  });

  afterEach(() => {
    vi.runAllTimers();
    vi.useRealTimers();
    cleanup();
  });

  it.each(["emerald", "noir", "chalk"])("restores the %s theme before hydration", (theme) => {
    localStorage.setItem("dot-theme", theme);
    start();
    expect(document.documentElement).toHaveAttribute("data-theme", theme);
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
    render(<LoadingScreen />);
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByAltText("DOT Concept Bar")).toHaveAttribute("src", "/dot-logo.png");
    expect(screen.getByText("Učitavanje")).toBeInTheDocument();
    expect(screen.getByText("Betöltés")).toBeInTheDocument();
    expect(screen.getByText("Loading")).toBeInTheDocument();
  });
});
