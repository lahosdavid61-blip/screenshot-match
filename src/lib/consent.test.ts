import { beforeEach, afterEach, describe, expect, it } from "vitest";
import { readConsent, saveConsent, rememberPreference } from "./consent";

beforeEach(() => {
  localStorage.clear();
  document.cookie = "dot_consent_v1=; Path=/; Max-Age=0";
});
afterEach(() => {
  document.cookie = "dot_consent_v1=; Path=/; Max-Age=0";
  localStorage.clear();
});

describe("DOT consent", () => {
  it("does not persist optional preferences before consent", () => {
    expect(readConsent()).toBeNull();
    rememberPreference("dot-lang", "hu");
    expect(localStorage.getItem("dot-lang")).toBeNull();
  });
  it("persists only after accepting", () => {
    saveConsent("accepted");
    expect(readConsent()).toBe("accepted");
    rememberPreference("dot-theme", "chalk");
    expect(localStorage.getItem("dot-theme")).toBe("chalk");
  });
  it("withdraws consent and removes optional preferences", () => {
    saveConsent("accepted");
    rememberPreference("dot-lang", "hu");
    rememberPreference("dot-theme", "noir");
    saveConsent("necessary");
    expect(readConsent()).toBe("necessary");
    expect(localStorage.getItem("dot-lang")).toBeNull();
    expect(localStorage.getItem("dot-theme")).toBeNull();
    rememberPreference("dot-lang", "en");
    expect(localStorage.getItem("dot-lang")).toBeNull();
  });
});
